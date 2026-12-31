package app.prep2027.dahdohy

import android.content.Context
import androidx.datastore.core.DataStore
import androidx.datastore.preferences.core.Preferences
import androidx.datastore.preferences.core.edit
import androidx.datastore.preferences.core.intPreferencesKey
import androidx.datastore.preferences.core.stringPreferencesKey
import androidx.datastore.preferences.preferencesDataStore
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.first
import kotlinx.coroutines.flow.map
import org.json.JSONArray
import org.json.JSONObject

val Context.dataStore: DataStore<Preferences> by preferencesDataStore(name = "dahdohy")

data class Snapshot(
    val answers: Map<String, String>,
    val locked: Set<String>,
    val grades: Map<String, Float>,
    val knownCards: Set<String> = emptySet(),
    val age: Int? = null,
    val quality: String? = null,
    val reduceOverride: Boolean? = null
) {
    fun isKnown(cardKey: String): Boolean = knownCards.contains(cardKey)
    fun answered(lessonId: String): Int = answers.keys.count { it.startsWith("$lessonId:") }
    fun correct(lessonId: String, total: Int): Int {
        var n = 0
        for (i in 0 until total) {
            val k = "$lessonId:$i"
            if (!locked.contains(k)) continue
            val g = grades[k] ?: 0f
            if (g >= 1f) n++
        }
        return n
    }
    fun subjectAnswered(subject: Subject): Int =
        subject.units.sumOf { u -> u.lessons.sumOf { answered(it.id) } }

    /** lessons that have at least one answer on this device */
    fun lessonsStarted(subject: Subject): Int =
        subject.units.sumOf { u -> u.lessons.count { answered(it.id) > 0 } }

    companion object {
        val Empty = Snapshot(emptyMap(), emptySet(), emptyMap(), emptySet())
    }
}

/** Answers, locks and grades on this device. Survives a restart. */
class ProgressRepo(private val context: Context) {
    private val K_ANSWERS = stringPreferencesKey("answers")
    private val K_LOCKED = stringPreferencesKey("locked")
    private val K_GRADES = stringPreferencesKey("grades")
    private val K_KNOWN = stringPreferencesKey("known_cards")
    private val K_ONBOARD = stringPreferencesKey("onboard_mode")
    private val K_XP = stringPreferencesKey("xp_events")
    private val K_AGE = intPreferencesKey("age")
    private val K_QUALITY = stringPreferencesKey("quality")
    private val K_REDUCE = stringPreferencesKey("reduce_motion")

    val state: Flow<Snapshot> = context.dataStore.data.map { p ->
        Snapshot(
            answers = parseObject(p[K_ANSWERS]),
            locked = parseArray(p[K_LOCKED]),
            grades = parseObject(p[K_GRADES]).mapValues { it.value.toFloatOrNull() ?: 0f },
            knownCards = parseArray(p[K_KNOWN]),
            age = p[K_AGE],
            quality = p[K_QUALITY],
            reduceOverride = when (p[K_REDUCE]) {
                "on" -> true
                "off" -> false
                else -> null
            }
        )
    }

    suspend fun setAnswer(key: String, value: String) {
        context.dataStore.edit { p ->
            val obj = JSONObject(p[K_ANSWERS] ?: "{}")
            obj.put(key, value)
            p[K_ANSWERS] = obj.toString()
        }
    }

    suspend fun lock(key: String, grade: Float) {
        context.dataStore.edit { p ->
            val arr = JSONArray(p[K_LOCKED] ?: "[]")
            val set = (0 until arr.length()).map { arr.getString(it) }.toMutableSet()
            set.add(key)
            p[K_LOCKED] = JSONArray(set.toList()).toString()
            val g = JSONObject(p[K_GRADES] ?: "{}")
            g.put(key, grade)
            p[K_GRADES] = g.toString()
        }
    }

    /** null until the student has chosen on the welcome screen; then "help" or "alone". */
    suspend fun onboardingMode(): String? {
        val p = context.dataStore.data.first()
        return p[K_ONBOARD]
    }

    /** "standard" or "lite". Null means the device decided. */
    suspend fun setQuality(value: String?) {
        context.dataStore.edit { prefs ->
            if (value == null) prefs.remove(K_QUALITY) else prefs[K_QUALITY] = value
        }
    }

    /** true or false forces the choice; null follows the system setting. */
    suspend fun setReduceMotion(value: Boolean?) {
        context.dataStore.edit { prefs ->
            when (value) {
                null -> prefs.remove(K_REDUCE)
                true -> prefs[K_REDUCE] = "on"
                false -> prefs[K_REDUCE] = "off"
            }
        }
    }

    /** The age the student gives once; it picks which stage character they get. */
    suspend fun setAge(value: Int) {
        context.dataStore.edit { it[K_AGE] = value }
    }

    suspend fun setOnboarding(mode: String) {
        context.dataStore.edit { it[K_ONBOARD] = mode }
    }

    suspend fun resetOnboarding() {
        context.dataStore.edit { it.remove(K_ONBOARD) }
    }

    suspend fun markKnown(cardKey: String, known: Boolean) {
        context.dataStore.edit { p ->
            val arr = JSONArray(p[K_KNOWN] ?: "[]")
            val set = (0 until arr.length()).map { arr.getString(it) }.toMutableSet()
            if (known) set.add(cardKey) else set.remove(cardKey)
            p[K_KNOWN] = JSONArray(set.toList()).toString()
        }
    }

    suspend fun clearAll() {
        context.dataStore.edit { it.clear() }
    }

    private fun parseObject(raw: String?): Map<String, String> {
        if (raw.isNullOrEmpty()) return emptyMap()
        return try {
            val o = JSONObject(raw)
            o.keys().asSequence().associateWith { o.optString(it) }
        } catch (e: Exception) {
            emptyMap()
        }
    }

    private fun parseArray(raw: String?): Set<String> {
        if (raw.isNullOrEmpty()) return emptySet()
        return try {
            val a = JSONArray(raw)
            (0 until a.length()).map { a.getString(it) }.toSet()
        } catch (e: Exception) {
            emptySet()
        }
    }
}
