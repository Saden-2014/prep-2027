package app.prep2027.dahdohy

/**
 * Written-answer grading, ported from the web app so both products mark the same way:
 * Arabic is normalised (diacritics, alef/hamza forms, ta-marbuta), stop words are
 * dropped, and the score is the share of the model answer's significant words the
 * student covered, counting a word when it matches or when its first four letters do.
 * Partial marks come from that share, never from string equality.
 */
object Grade {
    private val STOP = setOf(
        "من", "في", "على", "عن", "ان", "الى", "هو", "هي", "مع", "او", "ثم", "قد", "كل", "بس",
        "the", "a", "an", "of", "to", "and", "is", "are", "that", "it", "in", "on", "for",
        "with", "as", "by", "be", "this", "which", "their", "its"
    )

    fun norm(input: String): String {
        var s = input.lowercase()
        s = s.replace(Regex("[\\u064B-\\u0652\\u0640]"), "")
        s = s.replace(Regex("[أإآ]"), "ا")
        s = s.replace(Regex("ى"), "ي")
        s = s.replace(Regex("ة"), "ه")
        s = s.replace(Regex("[^\\p{L}\\p{N}\\s]"), " ")
        s = s.replace(Regex("\\s+"), " ")
        return s.trim()
    }

    fun keywords(input: String): List<String> =
        norm(input).split(" ").filter { it.length > 2 && it !in STOP }

    private fun same(a: String, b: String): Boolean {
        if (a == b) return true
        val n = minOf(a.length, b.length)
        if (n < 4) return false
        return a.take(4) == b.take(4)
    }

    /** 0..1 */
    fun written(answer: String, model: String): Float {
        val want = keywords(model)
        val got = keywords(answer)
        if (want.isEmpty() || got.isEmpty()) return 0f
        var hit = 0
        for (w in want) if (got.any { same(it, w) }) hit++
        return (hit.toFloat() / want.size).coerceIn(0f, 1f)
    }

    /** Which of the model answer's words the student missed, so the app can say why. */
    fun missing(answer: String, model: String): List<String> {
        val got = keywords(answer)
        return keywords(model).filter { w -> got.none { same(it, w) } }
    }

    fun choice(picked: Int, correct: Int): Boolean = picked >= 0 && picked == correct
}
