import type { DifficultyLabel, Lesson, LessonContentSection, LevelCode } from '../types/database';

interface GrammarSpec {
  id: string;
  slug: string;
  title: string;
  summary: string;
  level_code: LevelCode;
  difficulty: DifficultyLabel;
  estimated_minutes: number;
  is_featured?: boolean;
  sort_order: number;
  explanation: string;
  rules: string[];
  examples: { sentence: string; note: string }[];
  mistakes: { wrong: string; right: string; why: string }[];
}

const GRAMMAR_SPECS: GrammarSpec[] = [
  {
    id: 'les-gram-01',
    slug: 'parts-of-speech',
    title: 'Parts of Speech: The 8 Building Blocks of English',
    summary: 'Understand how nouns, pronouns, verbs, adjectives, adverbs, prepositions, conjunctions, and interjections work together in every sentence.',
    level_code: 'A1',
    difficulty: 'Beginner',
    estimated_minutes: 10,
    is_featured: true,
    sort_order: 1,
    explanation:
      'Every English word has a job in a sentence. Linguists call these jobs "parts of speech". Once you recognise the job a word is doing, it becomes much easier to build clear sentences and avoid word-order mistakes.',
    rules: [
      'Nouns name people, places, things, or ideas (teacher, city, book, honesty).',
      'Pronouns replace nouns to avoid repetition (I, she, they, it).',
      'Verbs express actions or states of being (walk, learn, is, seem).',
      'Adjectives describe nouns (warm, clear, busy).',
      'Adverbs describe verbs, adjectives, or other adverbs (quickly, very, always).',
      'Prepositions show relationships of time, place, or direction (on, at, under, to).',
      'Conjunctions join words or ideas (and, but, because, although).',
      'Interjections express brief emotion (Oh!, Well, Hello!).',
    ],
    examples: [
      { sentence: 'The patient teacher explained the rule clearly.', note: 'teacher (noun), patient (adjective), explained (verb), clearly (adverb)' },
      { sentence: 'She walked to the library because it was quiet.', note: 'She (pronoun), to (preposition), because (conjunction)' },
    ],
    mistakes: [
      { wrong: 'She speaks English very good.', right: 'She speaks English very well.', why: '"Good" is an adjective (describes nouns), while "well" is an adverb (describes the verb "speaks").' },
      { wrong: 'He is a carefully driver.', right: 'He is a careful driver.', why: 'Before a noun ("driver"), use an adjective ("careful"), not an adverb ("carefully").' },
    ],
  },
  {
    id: 'les-gram-02',
    slug: 'nouns-countable-uncountable',
    title: 'Nouns: Singular, Plural, Countable & Uncountable',
    summary: 'Learn how to name people, places, and things accurately, form plurals, and handle tricky uncountable nouns like advice and information.',
    level_code: 'A1',
    difficulty: 'Beginner',
    estimated_minutes: 12,
    sort_order: 2,
    explanation:
      'A noun names a person, place, object, or idea. In English, nouns are divided into countable nouns (things you can count: one apple, two apples) and uncountable nouns (substances or ideas you cannot count individually: water, advice, information).',
    rules: [
      'Most countable nouns add -s for plural (book -> books); nouns ending in -s, -sh, -ch, -x add -es (bus -> buses).',
      'Nouns ending in consonant + y change -y to -ies (city -> cities).',
      'Common irregular plurals: man -> men, woman -> women, child -> children, person -> people.',
      'Uncountable nouns never take -s or a/an: advice, information, furniture, luggage, news, water.',
      'To count uncountable nouns, use a unit phrase: "a piece of advice", "two bottles of water".',
    ],
    examples: [
      { sentence: 'I need some information about the train timetable.', note: 'Information is uncountable — never "informations".' },
      { sentence: 'Three children are waiting outside the classroom.', note: 'Irregular plural of child.' },
    ],
    mistakes: [
      { wrong: 'Thank you for your helpful advices.', right: 'Thank you for your helpful advice.', why: '"Advice" is uncountable in English and has no plural -s.' },
      { wrong: 'I have many luggages today.', right: 'I have a lot of luggage today.', why: 'Use "a lot of" or "much" with uncountable nouns, not "many".' },
    ],
  },
  {
    id: 'les-gram-03',
    slug: 'pronouns-personal-possessive',
    title: 'Pronouns: Subject, Object & Possessive Forms',
    summary: 'Replace repeated nouns naturally using I/me/my/mine and learn when to use reflexive pronouns like myself.',
    level_code: 'A1',
    difficulty: 'Beginner',
    estimated_minutes: 10,
    sort_order: 3,
    explanation:
      'Pronouns save us from repeating the same name over and over. English changes the pronoun depending on whether it performs the action (subject), receives the action (object), or shows ownership (possessive).',
    rules: [
      'Subject pronouns go before the verb: I, you, he, she, it, we, they.',
      'Object pronouns go after a verb or preposition: me, you, him, her, it, us, them.',
      'Possessive adjectives stand before a noun: my, your, his, her, its, our, their.',
      'Possessive pronouns stand alone without a noun: mine, yours, his, hers, ours, theirs.',
      'Never confuse "its" (belonging to it) with "it’s" (it is / it has).',
    ],
    examples: [
      { sentence: 'David called me, and I thanked him for his help.', note: 'Subject "I", object "me/him", possessive adjective "his".' },
      { sentence: 'Is this notebook yours or mine?', note: 'Possessive pronouns replace "your notebook" and "my notebook".' },
    ],
    mistakes: [
      { wrong: 'Me and Sarah went to the market.', right: 'Sarah and I went to the market.', why: 'When the pronoun is part of the subject doing the verb, use "I", not "me".' },
      { wrong: 'The dog wagged it’s tail.', right: 'The dog wagged its tail.', why: '"Its" shows possession; "it’s" always means "it is" or "it has".' },
    ],
  },
  {
    id: 'les-gram-04',
    slug: 'verbs-action-linking-auxiliary',
    title: 'Verbs: Main Verbs, "To Be", and Helping Verbs',
    summary: 'Master the engine of every English sentence: action verbs, linking verbs, and helper verbs (be, do, have).',
    level_code: 'A1',
    difficulty: 'Beginner',
    estimated_minutes: 12,
    sort_order: 4,
    explanation:
      'Every complete English sentence needs a verb. Verbs tell us what happens (action: run, write, speak) or describe a state (linking: am, is, are, feel, seem). Helping (auxiliary) verbs like do, be, and have help us form questions, negatives, and tenses.',
    rules: [
      'The verb "to be" changes by subject: I am, he/she/it is, you/we/they are.',
      'In Present Simple, add -s or -es to main verbs for he, she, and it: "She works", "He watches".',
      'Use "do" or "does" to make questions and negatives in Simple Present: "Do you live nearby?" "She does not (doesn’t) drive."',
      'After "do / does / did", the main verb returns to its base form without -s or -ed.',
    ],
    examples: [
      { sentence: 'Does Tariq work on Saturdays?', note: 'Base verb "work" follows "Does" (not "works").' },
      { sentence: 'We are ready to begin the lesson.', note: 'Linking verb "are" connects subject "We" to adjective "ready".' },
    ],
    mistakes: [
      { wrong: 'She don’t like cold weather.', right: 'She doesn’t like cold weather.', why: 'For he, she, and it, use "does not" (doesn’t).' },
      { wrong: 'Did you went to the office yesterday?', right: 'Did you go to the office yesterday?', why: 'After "Did", always use the base verb ("go"), never the past form ("went").' },
    ],
  },
  {
    id: 'les-gram-05',
    slug: 'adjectives-and-comparison',
    title: 'Adjectives & Comparatives / Superlatives',
    summary: 'Describe people and things clearly, put adjectives in natural order, and compare two or more items smoothly.',
    level_code: 'A1',
    difficulty: 'Beginner',
    estimated_minutes: 11,
    sort_order: 5,
    explanation:
      'Adjectives describe nouns and give clear detail ("a quiet café", "an urgent email"). Unlike many other languages, English adjectives never add -s for plural nouns.',
    rules: [
      'Place adjectives before the noun ("a tall building") or after linking verbs ("The building is tall").',
      'Never make adjectives plural: say "two blue pens", not "two blues pens".',
      'Short adjectives (1 syllable) add -er / -est: fast -> faster -> the fastest.',
      'Long adjectives (2+ syllables) use more / the most: useful -> more useful -> the most useful.',
      'Irregular forms: good -> better -> best; bad -> worse -> worst.',
    ],
    examples: [
      { sentence: 'This route is quicker than the highway.', note: 'Comparative for 1-syllable adjective + than.' },
      { sentence: 'That was the most helpful explanation in the chapter.', note: 'Superlative with "the most" for multi-syllable adjective.' },
    ],
    mistakes: [
      { wrong: 'This phone is more better than my old one.', right: 'This phone is better than my old one.', why: 'Never combine "more" with "-er" or "better".' },
      { wrong: 'I bought three reds apples.', right: 'I bought three red apples.', why: 'Adjectives stay singular even before plural nouns.' },
    ],
  },
  {
    id: 'les-gram-06',
    slug: 'adverbs-manner-frequency-degree',
    title: 'Adverbs of Manner, Frequency & Placement',
    summary: 'Describe how, when, and how often actions happen, and place adverbs in the right spot in your sentence.',
    level_code: 'A2',
    difficulty: 'Elementary',
    estimated_minutes: 11,
    sort_order: 6,
    explanation:
      'Adverbs add precision to verbs, adjectives, and whole sentences. They answer questions like "How?" (slowly, clearly), "How often?" (always, rarely), and "How much?" (quite, extremely).',
    rules: [
      'Many adverbs of manner are formed by adding -ly to an adjective: clear -> clearly, polite -> politely.',
      'Frequency adverbs (always, usually, often, sometimes, rarely, never) go BEFORE most main verbs: "I usually drink tea."',
      'Frequency adverbs go AFTER the verb "to be": "She is always punctual."',
      'Adverbs of manner usually come after the verb or object: "He answered the question politely."',
    ],
    examples: [
      { sentence: 'We rarely eat out on weekdays.', note: '"Rarely" goes before the main verb "eat".' },
      { sentence: 'She is always calm under pressure.', note: '"Always" goes after "is".' },
    ],
    mistakes: [
      { wrong: 'I go always to work by bus.', right: 'I always go to work by bus.', why: 'Frequency adverbs go before the main verb, not after it.' },
      { wrong: 'He closed the door quiet.', right: 'He closed the door quietly.', why: 'To describe how an action is done, use the adverb form "-ly".' },
    ],
  },
  {
    id: 'les-gram-07',
    slug: 'articles-a-an-the',
    title: 'Articles: Using A, An, The, and Zero Article',
    summary: 'Stop guessing between "a", "an", and "the" with practical sound-based and context-based rules.',
    level_code: 'A1',
    difficulty: 'Beginner',
    estimated_minutes: 12,
    is_featured: true,
    sort_order: 7,
    explanation:
      'Articles are small words that sit before nouns to show whether we are talking about something general ("a bus") or something specific ("the bus we missed").',
    rules: [
      'Use "a" before consonant SOUNDS: a book, a university (sounds like "yoo"), a one-hour trip (sounds like "w").',
      'Use "an" before vowel SOUNDS (a, e, i, o, u): an email, an hour (silent h), an MBA.',
      'Use "the" when both speaker and listener know which specific thing is meant, or when it was already mentioned.',
      'Use NO article (zero article) when talking about plural or uncountable things in general: "Coffee keeps me awake." "Teachers help students."',
    ],
    examples: [
      { sentence: 'I adopted a dog yesterday. The dog loves morning walks.', note: 'First mention uses "a"; second specific mention uses "the".' },
      { sentence: 'She waited for an hour outside the bank.', note: '"Hour" starts with a vowel sound (/aʊ/), so use "an".' },
    ],
    mistakes: [
      { wrong: 'He works at an university in Bristol.', right: 'He works at a university in Bristol.', why: '"University" starts with a /j/ ("yoo") consonant sound, so it takes "a".' },
      { wrong: 'The honesty is very important in friendships.', right: 'Honesty is very important in friendships.', why: 'General abstract ideas do not take "the".' },
    ],
  },
  {
    id: 'les-gram-08',
    slug: 'prepositions-time-place-movement',
    title: 'Prepositions of Time, Place & Movement (In, On, At)',
    summary: 'Use in, on, at, since, for, by, and until accurately when talking about schedules, locations, and directions.',
    level_code: 'A2',
    difficulty: 'Elementary',
    estimated_minutes: 13,
    sort_order: 8,
    explanation:
      'Prepositions are tiny words that create huge clarity. Think of a pyramid for "at, on, in": AT is for exact points, ON is for days and surfaces, and IN is for larger periods and enclosed spaces.',
    rules: [
      'Time: AT + exact clock time (at 8:30, at noon, at night); ON + days and dates (on Monday, on 14 June); IN + months, seasons, years, parts of the day (in May, in 2026, in the morning).',
      'Place: AT + specific address/point (at the bus stop, at reception); ON + surface/street (on the desk, on Oxford Street); IN + enclosed room/city/country (in the kitchen, in Delhi).',
      'Duration vs Point: "for" + length of time (for two hours); "since" + starting point (since Monday).',
    ],
    examples: [
      { sentence: 'Our flight leaves at 7:15 on Friday morning in October.', note: 'Exact time (at), day (on), month (in).' },
      { sentence: 'I have lived here since 2022 — for four years.', note: 'Point in time (since) vs duration (for).' },
    ],
    mistakes: [
      { wrong: 'Let us meet in Friday at the morning.', right: 'Let us meet on Friday in the morning.', why: 'Days take "on"; parts of the day (except night) take "in".' },
      { wrong: 'I am waiting here since two hours.', right: 'I have been waiting here for two hours.', why: 'Use "for" with a length of time ("two hours"), and Present Perfect Continuous for an action still continuing.' },
    ],
  },
  {
    id: 'les-gram-09',
    slug: 'conjunctions-linking-ideas',
    title: 'Conjunctions: Joining Ideas Smoothly',
    summary: 'Connect words and sentences logically with coordinating (FANBOYS) and subordinating conjunctions like although and because.',
    level_code: 'A2',
    difficulty: 'Elementary',
    estimated_minutes: 11,
    sort_order: 9,
    explanation:
      'Conjunctions act like bridges between thoughts. Instead of writing five short, choppy sentences, conjunctions show reason, contrast, choice, or time.',
    rules: [
      'Coordinating conjunctions (for, and, nor, but, or, yet, so) join two equal ideas.',
      'Subordinating conjunctions (because, although, since, while, unless, if) connect a main idea with a supporting reason, condition, or contrast.',
      'Never use BOTH "although" and "but" in the same sentence.',
      'Use "because" + subject + verb, and "because of" + noun.',
    ],
    examples: [
      { sentence: 'Although it was raining, we walked to the station.', note: 'Shows contrast without needing "but".' },
      { sentence: 'The match was delayed because of heavy fog.', note: '"Because of" precedes a noun phrase ("heavy fog").' },
    ],
    mistakes: [
      { wrong: 'Although he was tired, but he finished the report.', right: 'Although he was tired, he finished the report.', why: 'Use either "Although" at the start OR "but" in the middle — never both.' },
      { wrong: 'We stayed inside because the rain.', right: 'We stayed inside because of the rain.', why: 'Before a noun without a verb, use "because of".' },
    ],
  },
  {
    id: 'les-gram-10',
    slug: 'english-tenses-complete-guide',
    title: 'Tenses: Present, Past, Future & Perfect Aspects',
    summary: 'Master when to use Simple, Continuous, and Perfect tenses so your timeline is always crystal clear.',
    level_code: 'B1',
    difficulty: 'Intermediate',
    estimated_minutes: 16,
    is_featured: true,
    sort_order: 10,
    explanation:
      'English tenses combine time (Present, Past, Future) with aspect (Simple = facts/habits, Continuous = in progress, Perfect = completed before a point or connected to now). Knowing which picture each tense paints removes confusion.',
    rules: [
      'Present Simple ("I work"): habits, routines, permanent facts.',
      'Present Continuous ("I am working"): happening right now or temporary arrangement.',
      'Past Simple ("I worked"): finished action at a known past time (yesterday, in 2023).',
      'Present Perfect ("I have worked"): past action connected to the present, life experience, or unfinished time period ("this week").',
      'Future ("will" vs "going to"): "will" for instant decisions/promises; "going to" for prior plans.',
    ],
    examples: [
      { sentence: 'I finished the book last night, and I have already started the next one.', note: 'Past Simple for specific finished time ("last night"); Present Perfect for present relevance.' },
      { sentence: 'Look at those dark clouds — it is going to rain.', note: '"Going to" for predictions backed by visible evidence.' },
    ],
    mistakes: [
      { wrong: 'I have seen that film yesterday.', right: 'I saw that film yesterday.', why: 'Do not use Present Perfect with finished past time words like "yesterday" or "last year".' },
      { wrong: 'I am knowing the answer.', right: 'I know the answer.', why: 'State verbs like know, believe, understand, and own are normally not used in continuous (-ing) forms.' },
    ],
  },
  {
    id: 'les-gram-11',
    slug: 'subject-verb-agreement',
    title: 'Subject-Verb Agreement in Real Sentences',
    summary: 'Match singular and plural subjects with the right verb form, even with prepositional phrases, everyone, and either/or.',
    level_code: 'B1',
    difficulty: 'Intermediate',
    estimated_minutes: 12,
    sort_order: 11,
    explanation:
      'In English, the verb must agree in number with its true subject — not with a noun that happens to sit closer to the verb.',
    rules: [
      'Indefinite pronouns everyone, everybody, someone, nobody, each, and neither take a SINGULAR verb: "Everyone is welcome."',
      'Ignore phrases starting with "of", "with", or "along with" when finding the subject: "The box of apples IS heavy."',
      'With "either ... or" and "neither ... nor", the verb agrees with the noun closer to it.',
      'Collective nouns (team, family, staff) usually take singular verbs in American English ("The team is ready").',
    ],
    examples: [
      { sentence: 'One of my colleagues speaks four languages.', note: 'True subject is "One" (singular), not "colleagues".' },
      { sentence: 'Neither the manager nor the assistants were informed.', note: 'Closer subject "assistants" is plural -> "were".' },
    ],
    mistakes: [
      { wrong: 'Everyone in the room have a notebook.', right: 'Everyone in the room has a notebook.', why: '"Everyone" is grammatically singular and takes "has".' },
      { wrong: 'The list of new vocabulary words are on page four.', right: 'The list of new vocabulary words is on page four.', why: 'The subject is "list" (singular), not "words".' },
    ],
  },
  {
    id: 'les-gram-12',
    slug: 'sentence-structure-patterns',
    title: 'Sentence Structure: Simple, Compound & Complex',
    summary: 'Build natural English word order (SVO) and vary your sentence length for clearer speaking and writing.',
    level_code: 'B1',
    difficulty: 'Intermediate',
    estimated_minutes: 12,
    sort_order: 12,
    explanation:
      'English follows a reliable Subject + Verb + Object (SVO) backbone. Mixing simple sentences with compound and complex sentences gives your English rhythm and clarity.',
    rules: [
      'Basic statement order: Subject + Verb + Object + Place + Time ("She wrote a letter at home yesterday").',
      'Simple sentence: one independent clause ("The train arrived on time.").',
      'Compound sentence: two independent clauses joined by comma + coordinating conjunction ("The train arrived, and passengers boarded.").',
      'Complex sentence: one independent clause + at least one dependent clause ("When the train arrived, passengers boarded.").',
    ],
    examples: [
      { sentence: 'I practised speaking for twenty minutes before dinner.', note: 'Standard SVO + duration + time.' },
      { sentence: 'Because I reviewed my notes, the test felt manageable.', note: 'Complex sentence starting with dependent clause + comma.' },
    ],
    mistakes: [
      { wrong: 'I yesterday bought at the store a dictionary.', right: 'Yesterday I bought a dictionary at the store.', why: 'Do not split the verb ("bought") from its object ("a dictionary") with time or place phrases.' },
      { wrong: 'Is very important to read daily.', right: 'It is very important to read daily.', why: 'English statements always require an explicit subject ("It").' },
    ],
  },
  {
    id: 'les-gram-13',
    slug: 'active-and-passive-voice',
    title: 'Active and Passive Voice',
    summary: 'Choose active voice for energy and clarity, and passive voice when the action or result matters more than who did it.',
    level_code: 'B2',
    difficulty: 'Upper Intermediate',
    estimated_minutes: 13,
    sort_order: 13,
    explanation:
      'In active voice, the subject performs the action ("The chef prepared the meal"). In passive voice, the receiver becomes the subject ("The meal was prepared by the chef"). Passive voice is essential in news reports, instructions, and formal writing.',
    rules: [
      'Passive formula: Subject + appropriate form of "to be" + Past Participle (V3).',
      'Present Simple Passive: "Letters are delivered daily."',
      'Past Simple Passive: "The bridge was built in 1998."',
      'Present Perfect Passive: "The schedule has been updated."',
      'Only transitive verbs (verbs that take an object) can be made passive.',
    ],
    examples: [
      { sentence: 'Active: The committee approved the proposal. -> Passive: The proposal was approved by the committee.', note: 'Object "the proposal" moves to subject position.' },
      { sentence: 'My wallet was stolen on the bus.', note: 'Passive is natural when the doer is unknown.' },
    ],
    mistakes: [
      { wrong: 'The parcel was deliver this morning.', right: 'The parcel was delivered this morning.', why: 'Passive voice always requires the past participle ("delivered"), not the base verb.' },
      { wrong: 'An accident was happened near the bridge.', right: 'An accident happened near the bridge.', why: '"Happen" is intransitive (has no object) and can never be passive.' },
    ],
  },
  {
    id: 'les-gram-14',
    slug: 'direct-and-indirect-speech',
    title: 'Direct and Indirect (Reported) Speech',
    summary: 'Report what someone said accurately by shifting tenses, pronouns, and time expressions naturally.',
    level_code: 'B2',
    difficulty: 'Upper Intermediate',
    estimated_minutes: 14,
    sort_order: 14,
    explanation:
      'Direct speech repeats exact words inside quotation marks: Maya said, "I am tired." Indirect (reported) speech shares the message without quotes: Maya said that she was tired.',
    rules: [
      'When the reporting verb is past ("said", "told"), shift verbs one step back: am -> was, will -> would, can -> could, worked -> had worked.',
      'Use "say" without a personal object ("He said he was late") and "tell" WITH a personal object ("He told me he was late").',
      'Shift time words when needed: today -> that day, tomorrow -> the next day, yesterday -> the day before.',
      'For reported questions, use statement word order (subject before verb) and drop "do/does/did": "She asked where I lived."',
    ],
    examples: [
      { sentence: '"I will send the file tomorrow," he said. -> He said he would send the file the next day.', note: '"will" shifts to "would" and "tomorrow" to "the next day".' },
      { sentence: '"Where do you work?" she asked. -> She asked where I worked.', note: 'No "did" and normal statement order.' },
    ],
    mistakes: [
      { wrong: 'She told that the class was cancelled.', right: 'She told us that the class was cancelled. (or: She said that...)', why: '"Tell" must be followed by a listener (me, us, him).' },
      { wrong: 'He asked me where did I live.', right: 'He asked me where I lived.', why: 'Reported questions do not keep question inversion.' },
    ],
  },
  {
    id: 'les-gram-15',
    slug: 'modal-verbs-politeness-possibility',
    title: 'Modal Verbs: Ability, Permission, Advice & Deduction',
    summary: 'Sound polite, confident, and nuanced with can, could, may, might, must, have to, should, and would.',
    level_code: 'B1',
    difficulty: 'Intermediate',
    estimated_minutes: 14,
    sort_order: 15,
    explanation:
      'Modal verbs express attitude: ability, permission, obligation, advice, or likelihood. They are essential for polite English in shops, offices, and interviews.',
    rules: [
      'Modals never add -s for he/she/it and are followed directly by the base verb without "to" ("She must go", not "She musts to go").',
      'Polite requests: "Could you..." and "Would you mind + -ing..." sound much softer than "Give me...".',
      'Obligation: "must" (internal/strong rule) vs "have to" (external requirement). Negative difference: "mustn’t" = prohibited; "don’t have to" = not necessary.',
      'Past deduction: "must have + V3" (almost certain), "might have + V3" (possible), "can’t have + V3" (impossible).',
    ],
    examples: [
      { sentence: 'You don’t have to wear a tie, but you must bring your ID.', note: 'Not necessary vs mandatory.' },
      { sentence: 'Could you please send the agenda before noon?', note: 'Polite workplace request.' },
    ],
    mistakes: [
      { wrong: 'You must to finish this form today.', right: 'You must finish this form today.', why: 'Never put "to" after modal verbs like must, should, can, or might.' },
      { wrong: 'Tomorrow is a holiday, so you mustn’t go to work.', right: 'Tomorrow is a holiday, so you don’t have to go to work.', why: '"Mustn’t" means forbidden; "don’t have to" means no obligation.' },
    ],
  },
  {
    id: 'les-gram-16',
    slug: 'conditionals-zero-to-mixed',
    title: 'Conditionals: Zero, First, Second, Third & Mixed',
    summary: 'Express facts, real plans, imaginary situations, and past regrets using clear "if" structures.',
    level_code: 'B2',
    difficulty: 'Upper Intermediate',
    estimated_minutes: 15,
    is_featured: true,
    sort_order: 16,
    explanation:
      'Conditional sentences show cause and effect: "If A happens, B follows." English chooses different verb tenses in the "if" clause depending on whether the situation is always true, likely, imaginary, or already in the past.',
    rules: [
      'Zero Conditional (facts/habits): If + Present Simple, Present Simple ("If water reaches 100°C, it boils.").',
      'First Conditional (real future possibility): If + Present Simple, will + base verb ("If you study daily, your fluency will grow.").',
      'Second Conditional (unlikely/imaginary now): If + Past Simple, would + base verb ("If I had more time, I would learn Italian.").',
      'Third Conditional (imaginary past/regret): If + Past Perfect (had + V3), would have + V3 ("If we had left earlier, we would have caught the train.").',
    ],
    examples: [
      { sentence: 'If I were you, I would prepare three questions for the interviewer.', note: 'Second conditional uses "were" for advice.' },
      { sentence: 'If she had double-checked the address, she wouldn’t have got lost.', note: 'Third conditional reflects on an unchangeable past.' },
    ],
    mistakes: [
      { wrong: 'If it will rain tomorrow, we will cancel the picnic.', right: 'If it rains tomorrow, we will cancel the picnic.', why: 'Do not put "will" inside the "if" clause of a First Conditional.' },
      { wrong: 'If I would have known, I would have helped.', right: 'If I had known, I would have helped.', why: 'The "if" clause of a Third Conditional uses Past Perfect ("had known"), not "would have".' },
    ],
  },
  {
    id: 'les-gram-17',
    slug: 'clauses-relative-and-noun',
    title: 'Clauses: Relative Clauses (Who, Which, That) & Noun Clauses',
    summary: 'Add essential or extra information cleanly using defining vs non-defining relative clauses and embedded questions.',
    level_code: 'B2',
    difficulty: 'Upper Intermediate',
    estimated_minutes: 14,
    sort_order: 17,
    explanation:
      'A clause has a subject and a verb. Relative clauses describe a noun right before them ("the colleague who helped me"), while noun clauses act like a noun inside a bigger sentence ("I know what she meant").',
    rules: [
      'Defining relative clauses give essential information and use NO commas: "The book that you lent me is excellent."',
      'Non-defining relative clauses give extra information between commas and NEVER use "that": "London, which is on the Thames, is huge."',
      'Use "who" for people, "which" for things, "where" for places, and "whose" for possession.',
      'Do not repeat the pronoun inside a relative clause.',
    ],
    examples: [
      { sentence: 'The mentor who guided me last year still checks in.', note: 'Defining clause — identifies which mentor.' },
      { sentence: 'My brother, who lives in Toronto, is visiting next week.', note: 'Non-defining clause — extra detail set off by commas.' },
    ],
    mistakes: [
      { wrong: 'The woman who she works in reception is very kind.', right: 'The woman who works in reception is very kind.', why: '"Who" already serves as the subject; do not add "she".' },
      { wrong: 'My city, that is famous for coffee, is growing fast.', right: 'My city, which is famous for coffee, is growing fast.', why: 'After a comma in a non-defining clause, always use "which" (for things) or "who" (for people), never "that".' },
    ],
  },
  {
    id: 'les-gram-18',
    slug: 'punctuation-essential-rules',
    title: 'Punctuation: Commas, Apostrophes, Colons & Semicolons',
    summary: 'Write polished, readable English by mastering comma splices, apostrophes, colons, and semicolons.',
    level_code: 'B1',
    difficulty: 'Intermediate',
    estimated_minutes: 11,
    sort_order: 18,
    explanation:
      'Punctuation guides the reader’s eye and voice. Good punctuation prevents misunderstandings and immediately makes emails, essays, and cover letters look professional.',
    rules: [
      'Apostrophe for contraction (don’t = do not) and possession (Maya’s book; the students’ lounge).',
      'Never use a comma alone to join two complete sentences (a comma splice). Use a period, a semicolon, or comma + coordinating conjunction.',
      'Use a comma after an introductory phrase: "After the meeting, we went for lunch."',
      'Use a colon (:) after a complete sentence to introduce a list or explanation.',
    ],
    examples: [
      { sentence: 'The workshop was practical; everyone left with a clear action plan.', note: 'Semicolon links two closely related complete sentences.' },
      { sentence: 'Bring three items: a notebook, a pen, and your ID.', note: 'Colon introduces the list after a complete sentence.' },
    ],
    mistakes: [
      { wrong: 'I love morning walks, they clear my head.', right: 'I love morning walks; they clear my head. (or: I love morning walks because they clear my head.)', why: 'Joining two full sentences with only a comma is a comma splice.' },
      { wrong: 'The café sells fresh sandwich’s and coffee.', right: 'The café sells fresh sandwiches and coffee.', why: 'Never use an apostrophe to make a regular plural noun.' },
    ],
  },
  {
    id: 'les-gram-19',
    slug: 'advanced-grammar-inversion-cleft-participle',
    title: 'Advanced Grammar: Inversion, Cleft Sentences & Participle Clauses',
    summary: 'Elevate formal and persuasive English with negative inversion, emphasis structures, and concise participle clauses.',
    level_code: 'C1',
    difficulty: 'Advanced',
    estimated_minutes: 16,
    sort_order: 19,
    explanation:
      'At C1 and C2 levels, grammar becomes a tool for style, emphasis, and economy. Structures like inversion ("Seldom have I seen...") and cleft sentences ("What matters most is...") allow speakers and writers to highlight key arguments persuasively.',
    rules: [
      'Negative inversion: when a sentence begins with a negative or restrictive adverbial (Seldom, Rarely, Never, Not only, Little, Under no circumstances), invert the auxiliary verb and subject: "Not only did she finish early, but she also reviewed every section."',
      'It-clefts emphasise one element: "It was consistency that transformed her writing."',
      'Wh-clefts focus attention on an action or idea: "What you need is steady daily practice."',
      'Participle clauses replace long time or reason clauses concisely: "Having reviewed the contract, he signed it."',
    ],
    examples: [
      { sentence: 'Rarely have I encountered such a clear explanation.', note: 'Auxiliary "have" comes before subject "I" after "Rarely".' },
      { sentence: 'Encouraged by her progress, she applied for the fellowship.', note: 'Past participle clause expresses cause concisely.' },
    ],
    mistakes: [
      { wrong: 'Never I have seen such dedication.', right: 'Never have I seen such dedication.', why: 'When "Never" opens the sentence for emphasis, invert auxiliary "have" before "I".' },
      { wrong: 'Walking down the street, the library appeared on the left.', right: 'Walking down the street, I saw the library appear on the left.', why: 'Avoid dangling participles: the subject after the comma must be the one doing the walking.' },
    ],
  },
];

export const GRAMMAR_LESSONS: Lesson[] = GRAMMAR_SPECS.map((spec) => ({
  id: spec.id,
  slug: spec.slug,
  title: spec.title,
  summary: spec.summary,
  level_code: spec.level_code,
  category_slug: 'grammar',
  difficulty: spec.difficulty,
  estimated_minutes: spec.estimated_minutes,
  is_featured: Boolean(spec.is_featured),
  is_published: true,
  sort_order: spec.sort_order,
}));

export const GRAMMAR_CONTENT: LessonContentSection[] = GRAMMAR_SPECS.flatMap((spec) => [
  {
    id: `${spec.id}-sec-1`,
    lesson_id: spec.id,
    section_order: 1,
    section_type: 'explanation',
    heading: 'Simple Explanation',
    body_markdown: spec.explanation,
    structured_data: {},
  },
  {
    id: `${spec.id}-sec-2`,
    lesson_id: spec.id,
    section_order: 2,
    section_type: 'rules',
    heading: 'Key Rules to Remember',
    body_markdown: spec.rules.map((r) => `- ${r}`).join('\n'),
    structured_data: { items: spec.rules },
  },
  {
    id: `${spec.id}-sec-3`,
    lesson_id: spec.id,
    section_order: 3,
    section_type: 'examples',
    heading: 'Natural Examples',
    body_markdown: spec.examples.map((e) => `**${e.sentence}**\n_${e.note}_`).join('\n\n'),
    structured_data: { examples: spec.examples },
  },
  {
    id: `${spec.id}-sec-4`,
    lesson_id: spec.id,
    section_order: 4,
    section_type: 'mistakes',
    heading: 'Common Mistakes & Fixes',
    body_markdown: spec.mistakes
      .map((m) => `Incorrect: ${m.wrong}\nCorrect: ${m.right}\nWhy: ${m.why}`)
      .join('\n\n'),
    structured_data: { mistakes: spec.mistakes },
  },
]);
