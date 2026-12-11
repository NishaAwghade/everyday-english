import type { CategorySlug, DifficultyLabel, Lesson, LessonContentSection, LevelCode, SectionType } from '../types/database';

interface SkillLessonInput {
  id: string;
  slug: string;
  title: string;
  summary: string;
  level_code: LevelCode;
  category_slug: CategorySlug;
  difficulty: DifficultyLabel;
  estimated_minutes: number;
  is_featured?: boolean;
  sort_order: number;
  sections: {
    section_type: SectionType;
    heading: string;
    body_markdown: string;
    structured_data?: Record<string, unknown>;
  }[];
}

const SKILLS_INPUTS: SkillLessonInput[] = [
  // ================= SPEAKING (10 TOPICS) =================
  {
    id: 'les-spk-01',
    slug: 'greetings-and-introductions',
    title: 'Greetings and Introductions',
    summary: 'Say hello warmly, introduce yourself clearly, and respond naturally in both casual and polite settings.',
    level_code: 'A1',
    category_slug: 'speaking',
    difficulty: 'Beginner',
    estimated_minutes: 8,
    is_featured: true,
    sort_order: 1,
    sections: [
      {
        section_type: 'explanation',
        heading: 'How to Greet Someone Naturally',
        body_markdown:
          'A clear greeting sets a friendly tone. Use "Hello" or "Good morning" in polite or new situations, and "Hi" with friends or classmates. Follow your greeting with your name and a simple question.',
      },
      {
        section_type: 'dialogue',
        heading: 'Real-Life Dialogue: First Day at a Community Class',
        body_markdown: 'Listen and practise reading both roles aloud.',
        structured_data: {
          dialogue: [
            { speaker: 'Amira', line: 'Good morning! Is this seat free?' },
            { speaker: 'Liam', line: 'Yes, it is. Please go ahead. I am Liam, by the way.' },
            { speaker: 'Amira', line: 'Nice to meet you, Liam. I’m Amira. Where are you from?' },
            { speaker: 'Liam', line: 'I’m from Manchester, and I just moved here last month. What about you?' },
            { speaker: 'Amira', line: 'I grew up nearby. It’s great to have you in the class.' },
          ],
        },
      },
      {
        section_type: 'tips',
        heading: 'Useful Phrases to Practise Aloud',
        body_markdown: '- "Nice to meet you." (first time meeting someone)\n- "Nice to see you again." (meeting someone you already know)\n- "How are things going?" (friendly everyday check-in)',
      },
    ],
  },
  {
    id: 'les-spk-02',
    slug: 'everyday-conversations-small-talk',
    title: 'Everyday Conversations & Polite Small Talk',
    summary: 'Keep short conversations flowing smoothly with neighbours, classmates, and colleagues.',
    level_code: 'A2',
    category_slug: 'speaking',
    difficulty: 'Elementary',
    estimated_minutes: 10,
    sort_order: 2,
    sections: [
      {
        section_type: 'explanation',
        heading: 'The Secret to Easy Small Talk',
        body_markdown:
          'Good small talk follows a simple three-step rhythm: Answer briefly + add one small detail + ask a question back. This avoids awkward one-word answers.',
      },
      {
        section_type: 'dialogue',
        heading: 'Dialogue: Meeting a Neighbour in the Hallway',
        body_markdown: 'Notice how both speakers add a small detail to keep the chat comfortable.',
        structured_data: {
          dialogue: [
            { speaker: 'Priya', line: 'Hi Sam, how was your weekend?' },
            { speaker: 'Sam', line: 'It was lovely, thanks! I visited my sister and we cooked dinner together. How about yours?' },
            { speaker: 'Priya', line: 'Pretty quiet — I caught up on reading and went for a walk in the park.' },
            { speaker: 'Sam', line: 'That sounds relaxing. Have a great week ahead!' },
          ],
        },
      },
      {
        section_type: 'tips',
        heading: 'Follow-Up Starters',
        body_markdown: '- "How has your week been so far?"\n- "Did you do anything nice over the weekend?"\n- "I hope your afternoon goes smoothly."',
      },
    ],
  },
  {
    id: 'les-spk-03',
    slug: 'asking-questions-clearly',
    title: 'Asking Questions Clearly and Politely',
    summary: 'Form Wh-questions, Yes/No questions, and polite indirect questions when you need help or information.',
    level_code: 'A1',
    category_slug: 'speaking',
    difficulty: 'Beginner',
    estimated_minutes: 10,
    sort_order: 3,
    sections: [
      {
        section_type: 'explanation',
        heading: 'Direct vs Polite Questions',
        body_markdown:
          'In everyday English, starting a request with "Excuse me" and using "Could you tell me..." sounds warm and respectful when asking strangers or colleagues.',
      },
      {
        section_type: 'dialogue',
        heading: 'Dialogue: Asking for Help at a Train Station',
        body_markdown: 'Practise rising intonation on Yes/No questions and polite openers.',
        structured_data: {
          dialogue: [
            { speaker: 'Visitor', line: 'Excuse me, could you tell me which platform the Oxford train leaves from?' },
            { speaker: 'Staff', line: 'Certainly. It leaves from Platform 4, just past the bookshop.' },
            { speaker: 'Visitor', line: 'Thank you. Does it leave at 10:15?' },
            { speaker: 'Staff', line: 'Yes, right on time in ten minutes.' },
          ],
        },
      },
      {
        section_type: 'tips',
        heading: 'Question Patterns',
        body_markdown: '- Yes/No: "Do you have...?" / "Is there a...?"\n- Information: "Where is...?" / "What time does...?"\n- Polite indirect: "Could you tell me where the exit is?"',
      },
    ],
  },
  {
    id: 'les-spk-04',
    slug: 'talking-about-daily-routines',
    title: 'Talking About Daily Routines & Habits',
    summary: 'Describe your morning, work or study day, and evening routine fluently using time markers.',
    level_code: 'A1',
    category_slug: 'speaking',
    difficulty: 'Beginner',
    estimated_minutes: 9,
    sort_order: 4,
    sections: [
      {
        section_type: 'explanation',
        heading: 'Structuring Your Day in English',
        body_markdown:
          'Use Present Simple verbs and sequence words ("First", "After that", "Around noon", "In the evening") to explain your normal day clearly.',
      },
      {
        section_type: 'dialogue',
        heading: 'Dialogue: Comparing Weekday Schedules',
        body_markdown: 'Read aloud and substitute your own daily times.',
        structured_data: {
          dialogue: [
            { speaker: 'Noah', line: 'What time do you usually wake up on weekdays?' },
            { speaker: 'Elena', line: 'I usually wake up at 6:30, stretch for ten minutes, and make coffee.' },
            { speaker: 'Noah', line: 'Do you leave for work straight after breakfast?' },
            { speaker: 'Elena', line: 'Yes, around 7:45. In the evening, I cook dinner and practise English for twenty minutes.' },
          ],
        },
      },
      {
        section_type: 'tips',
        heading: 'Daily Routine Connectors',
        body_markdown: '- "First, I..."\n- "Then, around 8 o’clock, I..."\n- "Before going to bed, I usually..."',
      },
    ],
  },
  {
    id: 'les-spk-05',
    slug: 'shopping-and-cafe-conversations',
    title: 'Shopping & Café Conversations',
    summary: 'Ask for sizes and prices, order food politely, check payment options, and request an exchange or receipt.',
    level_code: 'A2',
    category_slug: 'speaking',
    difficulty: 'Elementary',
    estimated_minutes: 10,
    sort_order: 5,
    sections: [
      {
        section_type: 'explanation',
        heading: 'Polite Ordering and Shopping Language',
        body_markdown:
          'Avoid saying "Give me a coffee." Instead, use "I’d like..." or "Could I have..., please?" When shopping for clothes or groceries, "I’m just looking, thank you" is useful if you do not need help yet.',
      },
      {
        section_type: 'dialogue',
        heading: 'Dialogue: Buying a Jacket',
        body_markdown: 'Practise asking about sizes and return policies.',
        structured_data: {
          dialogue: [
            { speaker: 'Assistant', line: 'Hello! Let me know if you need any help.' },
            { speaker: 'Customer', line: 'Thanks! Do you have this green jacket in a medium?' },
            { speaker: 'Assistant', line: 'Let me check for you. Yes, here is a medium. The fitting rooms are on the left.' },
            { speaker: 'Customer', line: 'It fits well. I’ll take it. Can I pay by card, and could I have a receipt?' },
            { speaker: 'Assistant', line: 'Of course. Here is your receipt — you have 30 days to exchange it if needed.' },
          ],
        },
      },
    ],
  },
  {
    id: 'les-spk-06',
    slug: 'workplace-conversations-and-updates',
    title: 'Workplace Conversations & Team Updates',
    summary: 'Share progress updates, ask for clarification in meetings, and disagree respectfully with colleagues.',
    level_code: 'B1',
    category_slug: 'speaking',
    difficulty: 'Intermediate',
    estimated_minutes: 12,
    sort_order: 6,
    sections: [
      {
        section_type: 'explanation',
        heading: 'Clear, Collaborative Workplace English',
        body_markdown:
          'In professional settings, clarity and respect matter more than complex vocabulary. State what you completed, what is next, and any support you need.',
      },
      {
        section_type: 'dialogue',
        heading: 'Dialogue: Weekly Team Check-In',
        body_markdown: 'Notice how the speakers ask for clarification and offer constructive suggestions.',
        structured_data: {
          dialogue: [
            { speaker: 'Maya', line: 'Quick update from me: I finished the customer survey summary and shared the slides.' },
            { speaker: 'Daniel', line: 'Thanks, Maya. Could you clarify whether the client feedback is included in slide four?' },
            { speaker: 'Maya', line: 'Good catch — I’ll add the two client quotes right after this call.' },
            { speaker: 'Daniel', line: 'Appreciate it. Also, I see your point on the deadline, though pushing it by one day might prevent errors.' },
          ],
        },
      },
    ],
  },
  {
    id: 'les-spk-07',
    slug: 'interview-communication-skills',
    title: 'Job Interview Communication',
    summary: 'Answer "Tell me about yourself", describe strengths using the STAR method, and ask thoughtful closing questions.',
    level_code: 'B2',
    category_slug: 'speaking',
    difficulty: 'Upper Intermediate',
    estimated_minutes: 15,
    is_featured: true,
    sort_order: 7,
    sections: [
      {
        section_type: 'explanation',
        heading: 'The Present–Past–Future & STAR Frameworks',
        body_markdown:
          'For "Tell me about yourself", share your current role (Present), relevant past achievement (Past), and why this role excites you (Future). For behavioural questions, use STAR: Situation, Task, Action, Result.',
      },
      {
        section_type: 'dialogue',
        heading: 'Dialogue: Answering a Problem-Solving Question',
        body_markdown: 'Practise speaking at a steady, calm pace.',
        structured_data: {
          dialogue: [
            { speaker: 'Interviewer', line: 'Can you tell me about a time you solved a difficult problem at work?' },
            { speaker: 'Candidate', line: 'Certainly. Last year, our team kept missing weekly handoff deadlines because notes were scattered across three tools.' },
            { speaker: 'Candidate', line: 'I proposed a single shared checklist and ran a ten-minute Friday review. Within a month, late handoffs dropped to zero.' },
            { speaker: 'Interviewer', line: 'That’s a very practical solution. Do you have any questions for us?' },
            { speaker: 'Candidate', line: 'Yes — what does success in the first ninety days look like for someone in this role?' },
          ],
        },
      },
    ],
  },
  {
    id: 'les-spk-08',
    slug: 'telephone-and-video-call-etiquette',
    title: 'Telephone & Video Call Conversations',
    summary: 'Handle poor audio, confirm spellings and numbers, take messages, and close calls professionally.',
    level_code: 'B1',
    category_slug: 'speaking',
    difficulty: 'Intermediate',
    estimated_minutes: 10,
    sort_order: 8,
    sections: [
      {
        section_type: 'explanation',
        heading: 'Navigating Calls Without Body Language',
        body_markdown:
          'On phone calls, listeners cannot see your face, so speak slightly slower and confirm key details like names, dates, and reference numbers.',
      },
      {
        section_type: 'dialogue',
        heading: 'Dialogue: Rescheduling an Appointment by Phone',
        body_markdown: 'Practise polite hold requests and confirmation phrases.',
        structured_data: {
          dialogue: [
            { speaker: 'Receptionist', line: 'Good afternoon, Greenfield Clinic, Hannah speaking. How may I help?' },
            { speaker: 'Caller', line: 'Hello Hannah. My name is Omar Patel. Could I move my Thursday appointment to Friday morning?' },
            { speaker: 'Receptionist', line: 'Of course, Mr Patel. Bear with me one moment while I check the calendar. Is 9:30 suitable?' },
            { speaker: 'Caller', line: '9:30 works well. Sorry, the line broke up slightly — did you say Room 3?' },
            { speaker: 'Receptionist', line: 'Yes, Room 3 on the ground floor. We’ll see you on Friday.' },
          ],
        },
      },
    ],
  },
  {
    id: 'les-spk-09',
    slug: 'travel-airport-and-hotel-conversations',
    title: 'Travel Conversations: Airport, Hotel & Directions',
    summary: 'Check in at airports and hotels, ask about transport connections, and handle unexpected travel delays calmly.',
    level_code: 'A2',
    category_slug: 'speaking',
    difficulty: 'Elementary',
    estimated_minutes: 11,
    sort_order: 9,
    sections: [
      {
        section_type: 'explanation',
        heading: 'Essential Travel Communication',
        body_markdown:
          'Keep booking numbers ready and use clear, polite requests when asking about baggage, check-in times, Wi-Fi passwords, or walking directions.',
      },
      {
        section_type: 'dialogue',
        heading: 'Dialogue: Hotel Check-In',
        body_markdown: 'Practise key phrases for smooth check-in.',
        structured_data: {
          dialogue: [
            { speaker: 'Guest', line: 'Good evening. I have a reservation under the name Sofia Mendes for three nights.' },
            { speaker: 'Clerk', line: 'Welcome, Ms Mendes. May I see your passport, please? Breakfast is served from 7 to 10.' },
            { speaker: 'Guest', line: 'Thank you. Is there a quiet room available away from the street?' },
            { speaker: 'Clerk', line: 'Yes, I’ve placed you on the fourth floor overlooking the courtyard.' },
          ],
        },
      },
    ],
  },
  {
    id: 'les-spk-10',
    slug: 'speaking-confidence-exercises',
    title: 'Speaking Confidence Exercises: Thinking & Shadowing',
    summary: 'Overcome hesitation with 3 practical daily drills: Shadowing, the 60-Second Topic Drill, and Self-Repair Phrases.',
    level_code: 'B1',
    category_slug: 'speaking',
    difficulty: 'Intermediate',
    estimated_minutes: 12,
    sort_order: 10,
    sections: [
      {
        section_type: 'explanation',
        heading: 'Why Speaking Feels Harder Than Reading — and How to Fix It',
        body_markdown:
          'Confidence does not come from speaking without mistakes; it comes from knowing how to keep going smoothly when you pause for a word.',
      },
      {
        section_type: 'rules',
        heading: 'Three Daily 5-Minute Confidence Drills',
        body_markdown: '- Shadowing\n- 60-Second Monologue\n- Natural Filler Phrases',
        structured_data: {
          items: [
            'Shadowing: Play a short audio line, pause, and repeat it aloud immediately matching the rhythm and stress.',
            'The 60-Second Drill: Pick one everyday topic (your favourite meal, your hometown) and speak for one full minute without stopping to translate.',
            'Use calm thinking phrases instead of silent panic: "Let me think for a second...", "What I mean is...", "In other words...".',
          ],
        },
      },
    ],
  },

  // ================= READING (GRADED A1 - C2) =================
  {
    id: 'les-read-01',
    slug: 'sunday-morning-at-the-market',
    title: 'Sunday Morning at the Market (Beginner Passage)',
    summary: 'Read a warm, clear beginner story about shopping for fresh fruit and vegetables, with glossary notes.',
    level_code: 'A1',
    category_slug: 'reading',
    difficulty: 'Beginner',
    estimated_minutes: 8,
    is_featured: true,
    sort_order: 1,
    sections: [
      {
        section_type: 'passage',
        heading: 'Reading Passage',
        body_markdown:
          'Every Sunday morning, Mina walks ten minutes to the outdoor market near her apartment. The market opens at eight o’clock, so she always arrives early to choose the freshest food.\n\nFirst, she visits Mr. Green’s stall. She buys six red apples, a bunch of bananas, and two loaves of warm bread. Next, she stops at the flower corner and picks yellow tulips for her kitchen table. Before walking home, Mina sits on a wooden bench, drinks a cup of hot tea, and watches neighbours greet one another. Sunday morning is her favourite part of the week.',
        structured_data: {
          glossary: [
            { word: 'outdoor', meaning: 'outside, not inside a building' },
            { word: 'stall', meaning: 'a small table or stand where someone sells goods at a market' },
            { word: 'bunch', meaning: 'a group of things held or growing together (a bunch of bananas)' },
            { word: 'loaf (plural: loaves)', meaning: 'a full baked piece of bread' },
          ],
        },
      },
    ],
  },
  {
    id: 'les-read-02',
    slug: 'learning-a-new-route-short-story',
    title: 'The Missed Bus: A Short Story (Elementary)',
    summary: 'Follow how missing a morning bus turns into an unexpected discovery, with everyday past-tense verbs.',
    level_code: 'A2',
    category_slug: 'reading',
    difficulty: 'Elementary',
    estimated_minutes: 10,
    sort_order: 2,
    sections: [
      {
        section_type: 'passage',
        heading: 'Short Story',
        body_markdown:
          'On Tuesday morning, David woke up twenty minutes late. He put on his coat quickly, grabbed his umbrella, and ran to the bus stop. Unfortunately, he saw the number 14 bus drive away just as he reached the corner.\n\nThe next bus would not arrive for half an hour, so David decided to walk along the canal path instead. The air was cool and clear, and he noticed a quiet bakery he had never seen before. He bought a warm cinnamon roll and still reached his office five minutes before his first meeting. Sometimes a small delay brings a pleasant surprise.',
        structured_data: {
          glossary: [
            { word: 'unfortunately', meaning: 'sadly, due to bad luck' },
            { word: 'canal', meaning: 'a man-made waterway for boats, often with a walking path beside it' },
            { word: 'delay', meaning: 'when something happens later than planned' },
          ],
        },
      },
    ],
  },
  {
    id: 'les-read-03',
    slug: 'why-small-daily-habits-beat-cramming',
    title: 'Why Ten Minutes a Day Beats Weekend Cramming (Intermediate)',
    summary: 'Explore how spaced repetition and steady daily habits improve memory and language fluency.',
    level_code: 'B1',
    category_slug: 'reading',
    difficulty: 'Intermediate',
    estimated_minutes: 12,
    sort_order: 3,
    sections: [
      {
        section_type: 'passage',
        heading: 'Reading Passage',
        body_markdown:
          'Many language learners begin with great enthusiasm. On Saturday afternoon, they study grammar rules for three solid hours, copy forty new words into a notebook, and feel proud of their effort. Yet by Wednesday, half of those words have faded from memory.\n\nCognitive scientists call the solution "spaced practice". Rather than absorbing a huge amount of information in one sitting, the brain builds stronger connections when it revisits material briefly over several days. Ten focused minutes of reading aloud or reviewing five words over morning coffee gives your mind time to consolidate patterns during sleep. Consistency, not marathon sessions, turns passive knowledge into active confidence.',
        structured_data: {
          glossary: [
            { word: 'cramming', meaning: 'trying to study a large amount in a very short time' },
            { word: 'enthusiasm', meaning: 'strong excitement and interest' },
            { word: 'consolidate', meaning: 'to make something stronger and more secure in memory' },
            { word: 'passive knowledge', meaning: 'things you recognise when reading or listening, even if you cannot yet use them easily' },
          ],
        },
      },
    ],
  },
  {
    id: 'les-read-04',
    slug: 'the-architecture-of-public-libraries',
    title: 'Third Places: The Quiet Power of Public Libraries (Advanced)',
    summary: 'Read an advanced analytical essay on why free community spaces matter in modern cities, with academic vocabulary notes.',
    level_code: 'C1',
    category_slug: 'reading',
    difficulty: 'Advanced',
    estimated_minutes: 14,
    sort_order: 4,
    sections: [
      {
        section_type: 'passage',
        heading: 'Analytical Reading',
        body_markdown:
          'Sociologists often describe public libraries as vital "third places" — environments separate from both home and the workplace where individuals gather without any obligation to spend money. In an increasingly commercial urban landscape, few indoor spaces welcome a student preparing for exams, a newcomer learning the local language, and a retired neighbour reading the morning paper under the same roof.\n\nBeyond lending books, contemporary libraries serve as civic anchors. They bridge digital divides, host conversation circles, and preserve an atmosphere of unhurried concentration. Protecting these institutions is less about nostalgia for paper shelves and more about safeguarding equitable access to knowledge and community.',
        structured_data: {
          glossary: [
            { word: 'obligation', meaning: 'a duty or requirement to do something' },
            { word: 'civic anchor', meaning: 'a dependable institution that strengthens community life' },
            { word: 'equitable', meaning: 'fair and impartial, giving everyone genuine access' },
          ],
        },
      },
    ],
  },

  // ================= WRITING (9 TOPICS) =================
  {
    id: 'les-writ-01',
    slug: 'sentence-formation-basics',
    title: 'Sentence Formation: Building Complete, Clear Sentences',
    summary: 'Turn fragments into complete sentences using Subject + Verb + Complete Thought, and fix run-on sentences.',
    level_code: 'A1',
    category_slug: 'writing',
    difficulty: 'Beginner',
    estimated_minutes: 10,
    sort_order: 1,
    sections: [
      {
        section_type: 'writing_guide',
        heading: 'The 3 Checks for Every Sentence',
        body_markdown:
          'Every English sentence needs: (1) a clear subject (who or what), (2) a main verb (action or state), and (3) a capital letter at the start with closing punctuation (. ? !) at the end.',
        structured_data: {
          template: '[Subject] + [Verb] + [Object / Detail] + [Place / Time].',
          modelText: 'My sister (subject) studies (verb) medicine (object) in Pune (place) every evening (time).',
        },
      },
    ],
  },
  {
    id: 'les-writ-02',
    slug: 'paragraph-writing-structure',
    title: 'Paragraph Writing: Topic Sentence, Support & Closing',
    summary: 'Organise ideas into clean, readable paragraphs with one clear focus per paragraph.',
    level_code: 'A2',
    category_slug: 'writing',
    difficulty: 'Elementary',
    estimated_minutes: 12,
    sort_order: 2,
    sections: [
      {
        section_type: 'writing_guide',
        heading: 'The Burger / Frame Model for Paragraphs',
        body_markdown:
          'A strong paragraph sticks to ONE main idea. Start with a Topic Sentence that states your point, add 2–3 Supporting Sentences with examples or reasons, and end with a short Concluding Sentence.',
        structured_data: {
          template: '1. Topic Sentence (Main idea)\n2. Reason / Fact 1 + Example\n3. Reason / Fact 2 + Example\n4. Concluding Sentence (Summary thought)',
          modelText:
            'Cooking at home is one of the best habits for busy students. First, preparing simple meals saves a significant amount of money compared with ordering takeaway every day. Second, you can choose fresh ingredients and control how much salt or oil you use. Over time, even twenty minutes in the kitchen becomes a relaxing break from studying.',
        },
      },
    ],
  },
  {
    id: 'les-writ-03',
    slug: 'descriptive-writing-sensory-detail',
    title: 'Descriptive Writing: Showing With Clear Details',
    summary: 'Describe places, people, and experiences vividly using concrete nouns, precise adjectives, and sensory details.',
    level_code: 'B1',
    category_slug: 'writing',
    difficulty: 'Intermediate',
    estimated_minutes: 12,
    sort_order: 3,
    sections: [
      {
        section_type: 'writing_guide',
        heading: 'Show, Don’t Just Tell',
        body_markdown:
          'Instead of writing only "The café was nice", describe what someone sees, hears, and smells: warm wooden tables, the hum of quiet conversation, and freshly ground coffee.',
        structured_data: {
          template: 'Opening impression -> Visual details -> Sound / Smell / Atmosphere -> Personal feeling',
          modelText:
            'Sunlight slanted across the small corner bookshop, warming rows of well-read paperbacks. Outside, rain tapped softly against the glass, while inside the air smelled of cedarwood and fresh ink. Customers browsed slowly without checking their watches.',
        },
      },
    ],
  },
  {
    id: 'les-writ-04',
    slug: 'writing-clear-emails',
    title: 'Emails: Subject Lines, Openings, Requests & Sign-Offs',
    summary: 'Write clear, polite work and personal emails that people actually understand and reply to promptly.',
    level_code: 'B1',
    category_slug: 'writing',
    difficulty: 'Intermediate',
    estimated_minutes: 12,
    is_featured: true,
    sort_order: 4,
    sections: [
      {
        section_type: 'writing_guide',
        heading: 'Four Parts of an Effective Email',
        body_markdown:
          '1. Specific Subject Line ("Question about Thursday’s Workshop").\n2. Polite Greeting ("Dear Ms Nair," or "Hi Alex,").\n3. Short Purpose + Clear Action Needed.\n4. Courteous Sign-Off ("Kind regards," / "Best wishes,").',
        structured_data: {
          template: 'Subject: [Clear Topic & Date]\n\nDear [Name],\n\nI hope you are well. I am writing to [state purpose clearly in 1 sentence].\n\n[1–2 short paragraphs with key dates or questions.]\n\nPlease let me know if [action needed] by [day/time].\n\nKind regards,\n[Your Name]',
          modelText:
            'Subject: Rescheduling Friday’s Project Review\n\nDear Daniel,\n\nI hope you are having a good week. Could we move our project review from Friday at 10:00 to Monday at 11:00? I want to include the final client feedback before we meet.\n\nPlease let me know if Monday morning works for your schedule.\n\nKind regards,\nNadia Rahman',
        },
      },
    ],
  },
  {
    id: 'les-writ-05',
    slug: 'formal-letters-structure',
    title: 'Formal Letters: Layout, Tone & Closing Conventions',
    summary: 'Format official letters to landlords, banks, universities, or employers with exact salutation and sign-off rules.',
    level_code: 'B2',
    category_slug: 'writing',
    difficulty: 'Upper Intermediate',
    estimated_minutes: 13,
    sort_order: 5,
    sections: [
      {
        section_type: 'writing_guide',
        heading: 'Formal Letter Conventions',
        body_markdown:
          'Avoid contractions (write "I am writing", not "I’m writing") and slang. Remember the classic rule: if you open with "Dear Sir or Madam," close with "Yours faithfully,"; if you use a person’s name ("Dear Dr Patel,"), close with "Yours sincerely,".',
        structured_data: {
          template: '[Your Address]\n[Date]\n\n[Recipient Name / Title]\n[Organisation Address]\n\nDear [Name / Sir or Madam],\n\n[Paragraph 1: State purpose]\n[Paragraph 2: Key details / evidence]\n[Paragraph 3: Requested outcome]\n\nYours sincerely / Yours faithfully,\n[Full Name]',
          modelText:
            'Dear Ms Carter,\n\nI am writing to request an official letter confirming my completion of the Business Communication Certificate held between March and June 2026.\n\nI require this confirmation for my university application before 20 December. Thank you very much for your assistance.\n\nYours sincerely,\nArjun Mehta',
        },
      },
    ],
  },
  {
    id: 'les-writ-06',
    slug: 'informal-letters-and-messages',
    title: 'Informal Letters & Warm Messages to Friends',
    summary: 'Share news, invite friends, and say thank you naturally using contractions and warm conversational tone.',
    level_code: 'A2',
    category_slug: 'writing',
    difficulty: 'Elementary',
    estimated_minutes: 10,
    sort_order: 6,
    sections: [
      {
        section_type: 'writing_guide',
        heading: 'Keeping It Warm and Natural',
        body_markdown:
          'With friends and family, contractions ("I’m", "we’ve", "can’t wait") sound natural and friendly. Ask about the reader before sharing your own news.',
        structured_data: {
          template: 'Hi [First Name],\n\nHow have you been? [Personal opening]\n\n[Share your news or invitation clearly.]\n\nWrite back when you have a minute!\n\nWarmly / Best,\n[Your Name]',
          modelText:
            'Hi Sara,\n\nHow have you been? I hope your new apartment is starting to feel like home!\n\nI wanted to let you know that I’m visiting Brighton next Saturday. Would you like to meet for lunch near the pier around 12:30? Let me know if you’re free.\n\nTalk soon,\nMaya',
        },
      },
    ],
  },
  {
    id: 'les-writ-07',
    slug: 'applications-and-cover-letters',
    title: 'Applications & Cover Letters That Stand Out',
    summary: 'Write persuasive job, scholarship, and course applications connecting your experience directly to what the reader needs.',
    level_code: 'B2',
    category_slug: 'writing',
    difficulty: 'Upper Intermediate',
    estimated_minutes: 15,
    sort_order: 7,
    sections: [
      {
        section_type: 'writing_guide',
        heading: 'Connect Your Evidence to Their Needs',
        body_markdown:
          'Strong applications avoid vague praise ("I am hardworking"). Instead, cite one specific achievement with measurable impact and explain why this programme or team is the right match.',
        structured_data: {
          template: '1. Role/Programme & Why You Are Applying\n2. Relevant Experience + Specific Result\n3. Why This Organisation\n4. Polite Closing & Availability',
          modelText:
            'Dear Hiring Manager,\n\nI am writing to apply for the Customer Support Coordinator position at Oakridge Books. With three years of experience resolving customer enquiries across email and phone, I bring calm communication and reliable follow-through.\n\nIn my previous role, I created a clear FAQ guide that reduced repeat billing questions by 25% over six months. I admire Oakridge’s commitment to independent authors and would welcome the chance to support your readers.\n\nYours sincerely,\nTariq Hassan',
        },
      },
    ],
  },
  {
    id: 'les-writ-08',
    slug: 'essay-writing-opinion-and-argument',
    title: 'Essay Writing: Thesis Statements & Structured Arguments',
    summary: 'Plan and write well-reasoned essays with clear introductions, topic paragraphs, counterarguments, and conclusions.',
    level_code: 'C1',
    category_slug: 'writing',
    difficulty: 'Advanced',
    estimated_minutes: 16,
    sort_order: 8,
    sections: [
      {
        section_type: 'writing_guide',
        heading: 'The 4-Paragraph Balanced Essay Blueprint',
        body_markdown:
          'Introduction (hook + context + clear thesis statement) -> Body 1 (strongest supporting argument + evidence) -> Body 2 (second point or balanced counterargument) -> Conclusion (restate thesis in fresh words + final takeaway).',
        structured_data: {
          template: 'Intro: Context + Thesis\nBody 1: Point A + Evidence + Analysis\nBody 2: Counterargument + Rebuttal / Point B\nConclusion: Synthesis (no brand-new arguments)',
          modelText:
            'Thesis example: While remote work offers flexibility and saves commuting time, hybrid schedules remain more sustainable for mentoring new staff and maintaining shared team culture.',
        },
      },
    ],
  },
  {
    id: 'les-writ-09',
    slug: 'professional-communication-clarity',
    title: 'Professional Communication: Concise Reports & Tone Control',
    summary: 'Deliver constructive feedback, decline requests gracefully, and write executive summaries without jargon.',
    level_code: 'C2',
    category_slug: 'writing',
    difficulty: 'Proficient',
    estimated_minutes: 14,
    sort_order: 9,
    sections: [
      {
        section_type: 'writing_guide',
        heading: 'Precision Without Coldness',
        body_markdown:
          'Senior workplace writing cuts wordy padding ("At this moment in time" -> "Currently"; "Due to the fact that" -> "Because") while preserving diplomatic tone.',
        structured_data: {
          template: 'Bottom Line Up Front (1 sentence) -> Key Facts (bulleted) -> Next Step & Owner',
          modelText:
            'Thank you for sharing the Q3 draft. Overall, the cost analysis is clear and well-evidenced. Before we send it to finance, could we condense the executive summary to half a page and highlight the two timeline risks upfront?',
        },
      },
    ],
  },

  // ================= LISTENING (A1 - C1 + DICTATION) =================
  {
    id: 'les-list-01',
    slug: 'listening-ordering-at-a-bakery',
    title: 'Listening Exercise: Ordering Breakfast at a Bakery',
    summary: 'Practise catching numbers, food items, and polite responses in a slow, clear everyday audio clip.',
    level_code: 'A1',
    category_slug: 'listening',
    difficulty: 'Beginner',
    estimated_minutes: 8,
    is_featured: true,
    sort_order: 1,
    sections: [
      {
        section_type: 'audio_script',
        heading: 'Audio Track & Transcript',
        body_markdown:
          'Listen to the audio first without opening the transcript. Then check the words and test your understanding with dictation.',
        structured_data: {
          audioLines: [
            { speaker: 'Baker', text: 'Good morning! What can I get for you today?' },
            { speaker: 'Customer', text: 'Good morning. Could I have two cheese croissants and one large green tea, please?' },
            { speaker: 'Baker', text: 'Certainly. Would you like them warmed up?' },
            { speaker: 'Customer', text: 'Yes, please. How much is that altogether?' },
            { speaker: 'Baker', text: 'That comes to seven pounds fifty.' },
          ],
          dictationSentences: [
            'Could I have two cheese croissants and one large green tea, please?',
            'That comes to seven pounds fifty.',
          ],
        },
      },
    ],
  },
  {
    id: 'les-list-02',
    slug: 'listening-train-announcement-and-directions',
    title: 'Listening & Dictation: Station Announcement & Plan Change',
    summary: 'Catch platform numbers, departure times, and reason for delay in a realistic travel dialogue.',
    level_code: 'A2',
    category_slug: 'listening',
    difficulty: 'Elementary',
    estimated_minutes: 10,
    sort_order: 2,
    sections: [
      {
        section_type: 'audio_script',
        heading: 'Audio Track & Dictation Drill',
        body_markdown:
          'Focus on times, platform numbers, and place names while listening at normal speed (1.0x) or slower (0.8x).',
        structured_data: {
          audioLines: [
            { speaker: 'Announcer', text: 'Attention please. The ten fifteen service to Cambridge has moved from Platform Two to Platform Six.' },
            { speaker: 'Passenger', text: 'Did you hear that? Our train is leaving from Platform Six now.' },
            { speaker: 'Friend', text: 'Yes, good thing we listened closely! Let us walk over to the east footbridge right away.' },
          ],
          dictationSentences: [
            'The ten fifteen service to Cambridge has moved from Platform Two to Platform Six.',
            'Let us walk over to the east footbridge right away.',
          ],
        },
      },
    ],
  },
  {
    id: 'les-list-03',
    slug: 'listening-workplace-voicemail-comprehension',
    title: 'Listening Comprehension: Project Update Voicemail',
    summary: 'Listen to a clear workplace message and note action items, deadlines, and client feedback.',
    level_code: 'B1',
    category_slug: 'listening',
    difficulty: 'Intermediate',
    estimated_minutes: 11,
    sort_order: 3,
    sections: [
      {
        section_type: 'audio_script',
        heading: 'Audio Track & Dictation Drill',
        body_markdown:
          'Listen once for the main purpose, then a second time to catch exact dates and tasks.',
        structured_data: {
          audioLines: [
            { speaker: 'Clara', text: 'Hi Ben, this is Clara from the design team calling on Tuesday afternoon.' },
            { speaker: 'Clara', text: 'The client reviewed our homepage layout and really liked the calm colour palette.' },
            { speaker: 'Clara', text: 'However, they asked if we could make the contact button slightly larger before Thursday at four p.m.' },
            { speaker: 'Clara', text: 'Please send me an email once you have updated the file. Thanks!' },
          ],
          dictationSentences: [
            'The client reviewed our homepage layout and really liked the calm colour palette.',
            'Please send me an email once you have updated the file.',
          ],
        },
      },
    ],
  },
];

export const SKILLS_LESSONS: Lesson[] = SKILLS_INPUTS.map((item) => ({
  id: item.id,
  slug: item.slug,
  title: item.title,
  summary: item.summary,
  level_code: item.level_code,
  category_slug: item.category_slug,
  difficulty: item.difficulty,
  estimated_minutes: item.estimated_minutes,
  is_featured: Boolean(item.is_featured),
  is_published: true,
  sort_order: item.sort_order,
}));

export const SKILLS_CONTENT: LessonContentSection[] = SKILLS_INPUTS.flatMap((item) =>
  item.sections.map((sec, idx) => ({
    id: `${item.id}-sec-${idx + 1}`,
    lesson_id: item.id,
    section_order: idx + 1,
    section_type: sec.section_type,
    heading: sec.heading,
    body_markdown: sec.body_markdown,
    structured_data: sec.structured_data ?? {},
  }))
);
