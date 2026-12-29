package app.prep2027.dahdohy

import android.content.Context
import org.json.JSONObject

/** One question, exactly as the web app ships it. Nothing is generated here. */
data class Question(
    val kind: String,
    val text: String,
    val options: List<String>,
    val answerIndex: Int,
    val answerText: String,
    val explanation: String?,
    val hint: String?
)

data class Term(val term: String, val definition: String?)

data class Lesson(
    val id: String,
    val n: String,
    val title: String,
    val titleAr: String?,
    val terms: List<Term>,
    val questions: List<Question>
) {
    fun titleFor(arabic: Boolean): String = if (arabic) (titleAr ?: title) else title
}

data class CourseUnit(val n: Int, val title: String, val titleAr: String?, val lessons: List<Lesson>)

data class Subject(
    val id: String,
    val name: String,
    val nameAr: String,
    val glyph: String,
    val accent: String,
    val accent2: String,
    val units: List<CourseUnit>
) {
    fun nameFor(arabic: Boolean): String = if (arabic) nameAr else name
    val lessonCount: Int get() = units.sumOf { it.lessons.size }
    val questionCount: Int get() = units.sumOf { u -> u.lessons.sumOf { it.questions.size } }
}

/**
 * Reads the curriculum that the web app ships, exported from the same source files.
 * 6 subjects, 65 lessons, 644 questions at the time this was exported.
 */
object Content {
    private var loaded: List<Subject>? = null

    fun subjects(context: Context): List<Subject> {
        loaded?.let { return it }
        val raw = context.assets.open("content.json").bufferedReader().use { it.readText() }
        val root = JSONObject(raw)
        val arr = root.getJSONArray("subjects")
        val list = ArrayList<Subject>(arr.length())
        for (i in 0 until arr.length()) {
            val s = arr.getJSONObject(i)
            val units = ArrayList<CourseUnit>()
            val uArr = s.optJSONArray("units") ?: continue
            for (u in 0 until uArr.length()) {
                val uo = uArr.getJSONObject(u)
                val lessons = ArrayList<Lesson>()
                val lArr = uo.optJSONArray("lessons") ?: continue
                for (l in 0 until lArr.length()) {
                    val lo = lArr.getJSONObject(l)
                    val terms = ArrayList<Term>()
                    lo.optJSONArray("terms")?.let { ta ->
                        for (t in 0 until ta.length()) {
                            val to = ta.getJSONObject(t)
                            terms.add(Term(to.optString("t"), to.optString("d").ifEmpty { null }))
                        }
                    }
                    val qs = ArrayList<Question>()
                    lo.optJSONArray("qs")?.let { qa ->
                        for (q in 0 until qa.length()) {
                            val qo = qa.getJSONObject(q)
                            val opts = ArrayList<String>()
                            qo.optJSONArray("o")?.let { oa ->
                                for (o in 0 until oa.length()) opts.add(oa.getString(o))
                            }
                            val a = qo.opt("a")
                            qs.add(
                                Question(
                                    kind = qo.optString("k"),
                                    text = qo.optString("q"),
                                    options = opts,
                                    answerIndex = if (a is Int) a else -1,
                                    answerText = if (a is String) a else "",
                                    explanation = qo.optString("e").ifEmpty { null },
                                    hint = qo.optString("h").ifEmpty { null }
                                )
                            )
                        }
                    }
                    lessons.add(
                        Lesson(
                            id = lo.optString("id"),
                            n = lo.optString("n"),
                            title = lo.optString("title"),
                            titleAr = lo.optString("titleAr").ifEmpty { null },
                            terms = terms,
                            questions = qs
                        )
                    )
                }
                units.add(
                    CourseUnit(
                        n = uo.optInt("n"),
                        title = uo.optString("title"),
                        titleAr = uo.optString("titleAr").ifEmpty { null },
                        lessons = lessons
                    )
                )
            }
            list.add(
                Subject(
                    id = s.optString("id"),
                    name = s.optString("name"),
                    nameAr = s.optString("nameAr"),
                    glyph = s.optString("glyph"),
                    accent = s.optString("accent").ifEmpty { "#1685F8" },
                    accent2 = s.optString("accent2").ifEmpty { "#0F6FD1" },
                    units = units
                )
            )
        }
        loaded = list
        return list
    }
}
