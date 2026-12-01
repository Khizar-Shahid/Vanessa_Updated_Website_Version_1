import type { ServiceSlug } from './services';

export interface MiamiCardItem {
  title: string;
  body: string;
}

export interface MiamiStepItem {
  title: string;
  body: string;
}

export type MiamiSection =
  | {
      kind: 'prose';
      heading: string;
      introParagraphs: string[];
      listLead?: string;
      bullets?: string[];
      outroParagraphs?: string[];
      variant?: 'white' | 'warm';
    }
  | {
      kind: 'cards';
      heading: string;
      introParagraphs?: string[];
      listLead?: string;
      cards: MiamiCardItem[];
      outroParagraphs?: string[];
      columns?: 2 | 3;
      variant?: 'white' | 'warm';
    }
  | {
      kind: 'steps';
      heading: string;
      introParagraphs?: string[];
      steps: MiamiStepItem[];
      outroParagraphs?: string[];
      variant?: 'white' | 'warm';
    };

export interface MiamiServicePageContent {
  h1: string;
  heroParagraphs: string[];
  sections: MiamiSection[];
  faqHeading: string;
  faq: { q: string; a: string }[];
}

export const MIAMI_SERVICE_CONTENT: Record<ServiceSlug, MiamiServicePageContent> = {
  'individual-therapy': {
    h1: 'Feel Better. Understand Yourself. Move Forward.',
    heroParagraphs: [
      'Life can be challenging, and sometimes you need a safe space to talk, reflect, and work through what you are experiencing.',
      "At Thrive With Therapy, we offer individual therapy in Miami, FL, for adults who want to better understand their emotions, manage life's challenges, and create positive changes.",
      'Whether you are dealing with anxiety, stress, depression, relationship concerns, or major life changes, we are here to support you.',
    ],
    sections: [
      {
        kind: 'prose',
        heading: 'Personalized Individual Therapy That Meets Your Needs',
        introParagraphs: [
          'Your experiences, feelings, and goals are unique. Your therapy should be too.',
          'Our approach to individual counseling is collaborative and focused on your personal needs. We work together to understand what you are going through, explore patterns that may be affecting your life, and find practical ways to move forward.',
        ],
        listLead: 'With support from Vanessa M. Sierra, LMFT, you can work toward:',
        bullets: [
          'Managing stress and anxiety.',
          'Understanding difficult emotions.',
          'Building confidence and self-worth.',
          'Creating healthier relationships.',
          'Setting personal boundaries.',
          'Navigating life changes.',
          'Developing healthier coping skills.',
        ],
        variant: 'white',
      },
      {
        kind: 'cards',
        heading: 'What We Can Help You Work Through',
        introParagraphs: [
          'You do not need to face personal challenges alone. Individual therapy provides a supportive space to work through different concerns.',
        ],
        cards: [
          {
            title: 'Anxiety & Stress',
            body: 'Learn to understand anxious thoughts, manage stress, and feel more in control of your daily life.',
          },
          {
            title: 'Depression & Low Mood',
            body: 'Explore difficult emotions, understand your experiences, and work toward positive changes.',
          },
          {
            title: 'Self-Esteem & Confidence',
            body: 'Develop a healthier relationship with yourself and recognize your personal strengths.',
          },
          {
            title: 'Relationship Challenges',
            body: 'Understand relationship patterns, improve communication, and build healthier boundaries.',
          },
          {
            title: 'Life Transitions',
            body: 'Get support during major changes, including career shifts, breakups, family changes, and other important life events.',
          },
        ],
        columns: 3,
        variant: 'warm',
      },
      {
        kind: 'prose',
        heading: 'A Collaborative Approach to Your Growth',
        introParagraphs: [
          'At Thrive With Therapy, therapy is not about telling you what to do. It is about working together to understand your experiences and discover what works best for you.',
          'Your sessions provide time to talk openly, explore your concerns, and work toward meaningful personal goals.',
          'We focus on creating a comfortable, supportive environment where you can feel heard and understood.',
        ],
        variant: 'white',
      },
      {
        kind: 'steps',
        heading: 'What to Expect From Your Therapy Sessions',
        introParagraphs: [
          'Starting therapy can feel like a big step. We aim to make the process simple and comfortable.',
        ],
        steps: [
          {
            title: 'Initial Conversation',
            body: 'Share what brings you to therapy and what you hope to achieve.',
          },
          {
            title: 'Understanding Your Needs',
            body: 'Explore your experiences, thoughts, and emotions.',
          },
          {
            title: 'Personalized Goals',
            body: 'Work together to identify goals that matter to you.',
          },
          {
            title: 'Ongoing Support',
            body: 'Learn practical tools and build skills that support your everyday life.',
          },
        ],
        outroParagraphs: [
          'Individual therapy sessions are approximately 50 minutes, giving you dedicated time to focus on yourself and your personal growth.',
        ],
        variant: 'warm',
      },
      {
        kind: 'cards',
        heading: 'Online & In-Person Individual Therapy in Miami',
        introParagraphs: [
          'Getting support should fit into your life. Thrive With Therapy offers flexible therapy options.',
        ],
        cards: [
          {
            title: 'In-Person Therapy in Coral Gables',
            body: 'Meet with your therapist in a welcoming and supportive office environment in Coral Gables, Florida.',
          },
          {
            title: 'Online Therapy Across Florida',
            body: 'Prefer therapy from home? Online sessions offer a convenient way to receive support from a private and comfortable space.',
          },
        ],
        outroParagraphs: [
          'Both options provide an opportunity to work toward your personal goals.',
        ],
        columns: 2,
        variant: 'white',
      },
      {
        kind: 'prose',
        heading: 'Meet Your Therapist – Vanessa M. Sierra, LMFT',
        introParagraphs: [
          'Choosing a therapist is an important personal decision. You deserve someone who listens, respects your experiences, and understands your needs.',
          'Vanessa M. Sierra, LMFT, offers a collaborative and supportive approach to individual therapy. Her goal is to help clients better understand themselves, work through personal challenges, and create meaningful changes.',
          'You do not have to have all the answers before starting. You just need a place to begin.',
        ],
        variant: 'warm',
      },
    ],
    faqHeading: 'Frequently Asked Questions',
    faq: [
      {
        q: 'How long is an individual therapy session?',
        a: 'Individual therapy sessions are approximately 50 minutes long.',
      },
      {
        q: 'Do you offer online individual therapy?',
        a: 'Yes. Online therapy is available for clients throughout Florida.',
      },
      {
        q: 'Where is your therapy office located?',
        a: 'Thrive With Therapy offers in-person therapy in Coral Gables, Florida.',
      },
      {
        q: 'What should I talk about during my first session?',
        a: 'You can talk about anything that feels important to you, including your emotions, current challenges, personal experiences, and therapy goals.',
      },
      {
        q: 'How do I get started?',
        a: 'You can contact Thrive With Therapy to schedule a consultation and discuss your therapy needs.',
      },
    ],
  },

  'couples-therapy': {
    h1: 'Reconnect With Your Partner. Build a Stronger Relationship.',
    heroParagraphs: [
      'Every relationship has challenges. Sometimes, the same arguments happen again and again. You may feel misunderstood, emotionally distant, or unsure how to move forward together.',
      'At Thrive With Therapy, we offer couples therapy in Miami, FL, to help partners improve communication, rebuild trust, and develop a stronger emotional connection.',
      'Whether you are dealing with relationship conflicts, intimacy concerns, or major life changes, therapy can give you and your partner a safe space to understand each other and work toward a healthier relationship.',
      'Ready to work on your relationship?',
    ],
    sections: [
      {
        kind: 'prose',
        heading: 'Relationship Support That Brings You Closer',
        introParagraphs: [
          'You and your partner do not have to agree on everything. But understanding each other and communicating in a healthy way can make a big difference.',
          'Our approach to couples counseling focuses on understanding the patterns that create conflict and finding better ways to connect.',
        ],
        listLead: 'Together, you can work toward:',
        bullets: [
          'Improving communication and understanding.',
          'Managing arguments in healthier ways.',
          'Rebuilding trust after difficult experiences.',
          'Creating a stronger emotional connection.',
          'Improving intimacy and affection.',
          "Understanding each other's emotional needs.",
          'Working together through family and parenting challenges.',
        ],
        outroParagraphs: [
          'Every relationship is different. Your therapy sessions will focus on your shared concerns and goals.',
        ],
        variant: 'white',
      },
      {
        kind: 'cards',
        heading: 'What Can Couples Therapy Help With?',
        introParagraphs: [
          'Relationships can face different challenges over time. Couples therapy provides an opportunity to work through these concerns together.',
        ],
        cards: [
          {
            title: 'Communication Problems',
            body: 'Learn to express your feelings, listen to your partner, and discuss difficult topics without turning every conversation into an argument.',
          },
          {
            title: 'Frequent Arguments',
            body: 'Understand why the same disagreements keep happening and learn healthier ways to handle conflict.',
          },
          {
            title: 'Emotional Distance',
            body: 'If you feel disconnected from your partner, therapy can help you understand what has changed and work toward rebuilding your connection.',
          },
          {
            title: 'Trust Issues',
            body: 'Work through relationship concerns, understand what has affected trust, and explore ways to rebuild a stronger foundation.',
          },
          {
            title: 'Intimacy Challenges',
            body: "Talk about emotional and physical connection in a supportive environment and understand each other's needs.",
          },
          {
            title: 'Marriage and Life Transitions',
            body: 'Prepare for marriage, parenting, family changes, or other important stages of your relationship.',
          },
        ],
        columns: 3,
        variant: 'warm',
      },
      {
        kind: 'prose',
        heading: 'Our Approach to Couples Counseling',
        introParagraphs: [
          'At Thrive With Therapy, we believe both partners deserve to feel heard and respected.',
          'Vanessa M. Sierra, LMFT, uses principles from the Gottman Method and Emotionally Focused Therapy (EFT) to help couples understand their relationship patterns and develop healthier ways to connect.',
        ],
        listLead: 'Our approach focuses on:',
        bullets: [
          'Understanding emotional needs and attachment patterns.',
          'Recognizing communication habits that lead to conflict.',
          'Improving emotional safety and trust.',
          'Practicing active listening and honest communication.',
          'Developing practical ways to manage disagreements.',
        ],
        outroParagraphs: [
          'The goal is not to decide who is right or wrong. It is to help both partners understand each other and work toward positive changes.',
        ],
        variant: 'white',
      },
      {
        kind: 'steps',
        heading: 'What to Expect During Couples Therapy',
        introParagraphs: [
          'Starting couples therapy can feel uncomfortable, especially when you have been dealing with the same problems for a long time.',
          'We aim to create a balanced and supportive space where both partners can share their experiences.',
        ],
        steps: [
          {
            title: '1. Understanding Your Relationship',
            body: 'You and your partner will have an opportunity to discuss your concerns, relationship history, and goals.',
          },
          {
            title: '2. Identifying Relationship Patterns',
            body: 'Explore the communication habits and reactions that may be creating distance or repeated arguments.',
          },
          {
            title: '3. Learning Better Communication',
            body: 'Practice listening, expressing feelings, and discussing difficult topics in healthier ways.',
          },
          {
            title: '4. Building a Stronger Connection',
            body: 'Work together on practical strategies that support trust, emotional connection, and a healthier relationship.',
          },
        ],
        variant: 'warm',
      },
      {
        kind: 'cards',
        heading: 'Online & In-Person Couples Therapy in Miami',
        introParagraphs: [
          'Finding time for relationship support can be difficult with work, family, and everyday responsibilities.',
          'Thrive With Therapy offers flexible options to make couples counseling more accessible.',
        ],
        cards: [
          {
            title: 'Online Couples Therapy',
            body: 'Attend therapy sessions online from a private and comfortable space. Online therapy is available for couples throughout Florida.',
          },
          {
            title: 'In-Person Couples Therapy',
            body: 'Meet with Vanessa at our Coral Gables practice for in-person couples therapy.',
          },
        ],
        outroParagraphs: [
          'Both options provide a supportive environment to work on your relationship goals.',
        ],
        columns: 2,
        variant: 'white',
      },
      {
        kind: 'prose',
        heading: 'Meet Your Couples Therapist – Vanessa M. Sierra, LMFT',
        introParagraphs: [
          'Choosing the right therapist is an important step for you and your partner.',
          'Vanessa M. Sierra, LMFT, provides a thoughtful and collaborative approach to couples therapy. She helps partners understand their relationship patterns, communicate more openly, and work toward stronger emotional connections.',
          'Her approach combines Gottman Method and Emotionally Focused Therapy (EFT) principles to support healthier relationships.',
          'Both partners deserve a space where they can feel respected, understood, and supported.',
        ],
        variant: 'warm',
      },
    ],
    faqHeading: 'Frequently Asked Questions',
    faq: [
      {
        q: 'What if my partner is not sure about attending couples therapy?',
        a: 'It is normal for one partner to feel unsure about therapy. Couples counseling is not about blaming anyone or taking sides. It is about understanding relationship patterns and finding healthier ways to communicate.',
      },
      {
        q: 'What approach do you use for couples therapy?',
        a: 'Vanessa uses principles from the Gottman Method and Emotionally Focused Therapy (EFT) to help couples improve communication, build emotional safety, and strengthen their connection.',
      },
      {
        q: 'Can couples therapy help with frequent arguments?',
        a: 'Yes. Therapy can help you understand why arguments happen, recognize unhealthy communication patterns, and develop better ways to manage disagreements.',
      },
      {
        q: 'Do you offer online couples therapy in Miami?',
        a: 'Yes. Online therapy is available for couples throughout Florida.',
      },
      {
        q: 'Where can we attend in-person couples therapy?',
        a: 'In-person sessions are available at the Thrive With Therapy practice in Coral Gables, Florida.',
      },
      {
        q: 'Do we need to have serious relationship problems to start therapy?',
        a: 'No. Couples can also attend therapy to improve communication, strengthen their connection, prepare for marriage, or work through life changes.',
      },
    ],
  },

  'parenting-family-therapy': {
    h1: 'Parenting & Family Therapy in Miami, FL',
    heroParagraphs: [
      'Build a Stronger Family Through Understanding, Communication & Healthy Boundaries.',
      "Raising children is not always easy. Parents may feel overwhelmed by daily responsibilities, repeated arguments, or changes in their children's behavior. Sometimes, families need help finding a better way to communicate and understand each other.",
      'At Thrive With Therapy, we provide parenting and family therapy in Miami, FL, to help families work through challenges, improve relationships, and create a healthier home environment.',
      "Our goal is to help parents feel more confident and help family members understand each other's needs.",
    ],
    sections: [
      {
        kind: 'prose',
        heading: 'Is Parenting & Family Therapy Right for Your Family?',
        introParagraphs: [
          'Family therapy can be helpful when everyday challenges start affecting relationships at home.',
        ],
        listLead: 'We work with:',
        bullets: [
          'Parents who feel exhausted or overwhelmed by parenting responsibilities.',
          'Families dealing with frequent arguments and power struggles.',
          'Parents adjusting to divorce, remarriage, or changes in family roles.',
          'Families experiencing challenges with teenagers.',
          'Parents who want to break unhealthy generational patterns.',
          'Families looking to create better rules and boundaries at home.',
        ],
        outroParagraphs: [
          'You do not need to wait until family problems become bigger. Getting support early can help you understand what is happening and make positive changes.',
        ],
        variant: 'white',
      },
      {
        kind: 'cards',
        heading: 'Helping Parents Find the Balance Between Love and Authority',
        introParagraphs: [
          'Children need love, attention, guidance, and clear boundaries. Finding the right balance can sometimes be difficult.',
          'Our family counseling approach helps parents understand how to maintain a warm relationship with their children while also providing consistent guidance.',
        ],
        listLead: 'We focus on:',
        cards: [
          {
            title: 'Positive Parenting',
            body: 'Learn ways to guide children without relying on fear, harsh reactions, or constant arguments.',
          },
          {
            title: 'Healthy Family Boundaries',
            body: 'Create clear rules and expectations that help everyone understand their responsibilities.',
          },
          {
            title: 'Understanding Teenage Emotions',
            body: 'Learn how to respond to emotional outbursts, anxiety, and other challenges that may happen during adolescence.',
          },
          {
            title: 'Breaking Generational Patterns',
            body: 'Understand how your own childhood experiences may influence your parenting style and work toward healthier habits.',
          },
        ],
        columns: 2,
        variant: 'warm',
      },
      {
        kind: 'prose',
        heading: 'How We Work With Families',
        introParagraphs: [
          "Every family has a different story. Our sessions are designed around your family's needs, concerns, and goals.",
        ],
        listLead: 'Depending on the situation, therapy may include:',
        bullets: [
          'Parent-only coaching sessions.',
          'Joint sessions with parents and children.',
          'Discussions about family rules and expectations.',
          'Support with communication between parents and children.',
          'Guidance for handling family disagreements.',
          'Strategies for creating consistency across households.',
        ],
        outroParagraphs: [
          'We look beyond individual behavior and explore how the entire family communicates, responds to stress, and handles difficult situations.',
        ],
        variant: 'white',
      },
      {
        kind: 'prose',
        heading: 'Supporting Families Through Major Life Changes',
        introParagraphs: [
          'Family relationships can change as children grow and parents experience new responsibilities.',
          'Divorce, remarriage, adolescence, and changes in family roles can create stress for everyone.',
        ],
        listLead: 'Family therapy can help you:',
        bullets: [
          'Adjust to new family structures.',
          'Improve communication between parents and children.',
          'Develop consistent co-parenting expectations.',
          'Understand changing emotional needs.',
          'Work through disagreements in healthier ways.',
        ],
        outroParagraphs: [
          'The aim is to help your family move forward with greater understanding and respect.',
        ],
        variant: 'warm',
      },
      {
        kind: 'prose',
        heading: 'Family Therapy in Miami With Vanessa M.M. Sierra, LMFT',
        introParagraphs: [
          'At Thrive With Therapy, Vanessa M.M. Sierra, LMFT, provides a calm and collaborative space for families to discuss their concerns.',
          'Her approach focuses on understanding the patterns beneath family challenges rather than placing blame on one person.',
          'Parents and family members can work together to develop healthier communication habits, clearer boundaries, and stronger relationships.',
        ],
        variant: 'white',
      },
      {
        kind: 'steps',
        heading: 'In-Person & Online Therapy Options',
        introParagraphs: [
          'Thrive With Therapy offers online and in-person therapy options to make getting support more convenient.',
        ],
        steps: [
          {
            title: 'In-Person Sessions',
            body: 'Visit our Coral Gables practice for a comfortable and supportive therapy experience.',
          },
          {
            title: 'Online Sessions',
            body: 'Connect with your therapist from a private space through online therapy throughout Florida.',
          },
        ],
        outroParagraphs: [
          'The best option for your family can be discussed during your consultation.',
        ],
        variant: 'warm',
      },
    ],
    faqHeading: 'Frequently Asked Questions',
    faq: [
      {
        q: 'Will my child attend family therapy sessions alone or with parents?',
        a: "Depending on your child's age and clinical needs, therapy may include parent consultations and joint family sessions.",
      },
      {
        q: 'Can family therapy help with parent-child conflicts?',
        a: 'Yes. Family therapy helps families understand communication patterns, manage stress, and improve relationships instead of focusing only on blaming one person.',
      },
      {
        q: 'Can parents attend sessions without their children?',
        a: 'Yes. Parent-only coaching sessions may be included when clinically appropriate.',
      },
      {
        q: 'Can family therapy help with co-parenting after divorce?',
        a: 'Family therapy can help parents work toward better communication, consistent expectations, and healthier co-parenting arrangements.',
      },
      {
        q: 'Where is parenting and family therapy available?',
        a: 'Thrive With Therapy offers online therapy throughout Florida and in-person sessions at its Coral Gables practice.',
      },
    ],
  },

  'trauma-therapy': {
    h1: 'You Deserve to Feel Safe, Supported, and Understood.',
    heroParagraphs: [
      'Difficult experiences can stay with us long after they happen. You may find yourself feeling anxious, avoiding certain situations, struggling with trust, or reacting strongly to things that remind you of the past.',
      'At Thrive With Therapy, we provide trauma therapy in Miami, FL, to help individuals understand their experiences, process difficult emotions, and develop healthier ways to move forward.',
      'You do not have to share everything at once or have all the answers. Therapy gives you a supportive space to begin your healing journey at your own pace.',
      "You deserve support. Let's take the first step together.",
    ],
    sections: [
      {
        kind: 'prose',
        heading: 'When the Past Still Affects Your Present',
        introParagraphs: [
          'Trauma can affect how you think, feel, respond to others, and experience everyday life. It does not always come from one major event. Difficult childhood experiences, unhealthy relationships, loss, and long periods of stress can also have a lasting impact.',
        ],
        listLead: 'You may notice:',
        bullets: [
          'Feeling anxious or unsafe even when there is no clear danger.',
          'Having unwanted memories of difficult experiences.',
          'Avoiding people, places, or situations that bring back painful memories.',
          'Finding it difficult to trust other people.',
          'Feeling emotionally disconnected or overwhelmed.',
          'Experiencing problems with sleep or relaxation.',
          'Reacting strongly to certain words, situations, or reminders.',
        ],
        outroParagraphs: [
          'These experiences can be difficult to manage alone. Trauma-informed therapy can help you better understand your reactions and explore ways to cope.',
        ],
        variant: 'white',
      },
      {
        kind: 'cards',
        heading: 'Different Experiences Can Leave Emotional Scars',
        introParagraphs: [
          'Everyone experiences difficult situations differently. What affects one person may not affect another in the same way.',
        ],
        listLead: 'Trauma therapy can provide support for people dealing with:',
        cards: [
          {
            title: 'Childhood Experiences',
            body: 'Difficult childhood experiences can affect self-esteem, relationships, and emotional well-being later in life.',
          },
          {
            title: 'Relationship Trauma',
            body: 'Unhealthy relationships, emotional abuse, betrayal, or controlling behavior can make it difficult to feel safe and trust others.',
          },
          {
            title: 'Emotional and Psychological Trauma',
            body: 'Experiences involving fear, rejection, neglect, or ongoing emotional stress can affect how you see yourself and others.',
          },
          {
            title: 'Major Life Events',
            body: 'Accidents, sudden loss, medical experiences, or other unexpected events can create emotional difficulties that continue over time.',
          },
        ],
        columns: 2,
        variant: 'warm',
      },
      {
        kind: 'prose',
        heading: 'Understanding Your Triggers and Emotional Responses',
        introParagraphs: [
          'Sometimes, a small situation can bring back strong emotions connected to a past experience.',
          'You may feel upset, anxious, angry, or overwhelmed without fully understanding why.',
          'In therapy, you can explore these emotional responses and learn more about what triggers them.',
        ],
        listLead: 'Our approach focuses on helping you:',
        bullets: [
          'Recognize emotional triggers.',
          'Understand patterns connected to past experiences.',
          'Develop healthier coping strategies.',
          'Improve emotional awareness.',
          'Build confidence and personal boundaries.',
          'Feel more comfortable in everyday situations.',
        ],
        outroParagraphs: [
          'The goal is to help you understand yourself without judging your experiences.',
        ],
        variant: 'white',
      },
      {
        kind: 'prose',
        heading: 'A Supportive Approach to Trauma Recovery',
        introParagraphs: [
          'At Thrive With Therapy, we understand that discussing difficult experiences can take time.',
          'Vanessa M. Sierra, LMFT, provides a collaborative and supportive approach that respects your personal experiences and comfort level.',
          'Your therapy process focuses on understanding your needs rather than rushing you into difficult conversations.',
        ],
        listLead: 'We work together to create a space where you can:',
        bullets: [
          'Talk about your experiences when you feel ready.',
          'Explore thoughts and emotions at your own pace.',
          'Understand how past experiences affect your present life.',
          'Develop practical tools for managing difficult feelings.',
          'Work toward healthier relationships and emotional well-being.',
        ],
        outroParagraphs: [
          'There is no single timeline for healing. Your progress and therapy goals will be based on your individual needs.',
        ],
        variant: 'warm',
      },
      {
        kind: 'cards',
        heading: 'What Happens During Trauma Therapy?',
        introParagraphs: [
          'You may feel nervous about starting therapy, especially if you have never talked about your experiences before.',
          'Your first sessions are an opportunity to discuss what brings you to therapy and what kind of support you are looking for.',
        ],
        cards: [
          {
            title: 'Getting to Know Your Experiences',
            body: 'Your therapist will listen to your concerns and learn about the challenges you are currently facing.',
          },
          {
            title: 'Understanding Your Emotional Patterns',
            body: 'You can explore how certain experiences may affect your thoughts, feelings, and daily behavior.',
          },
          {
            title: 'Developing Coping Skills',
            body: 'Learn practical ways to manage emotional triggers, stress, and difficult situations.',
          },
          {
            title: 'Working Toward Personal Goals',
            body: 'You and your therapist will work together to identify goals that support your emotional well-being and personal growth.',
          },
        ],
        outroParagraphs: [
          'You are not expected to discuss everything in your first session. The process moves at a pace that feels comfortable for you.',
        ],
        columns: 2,
        variant: 'white',
      },
      {
        kind: 'cards',
        heading: 'Trauma Therapy in Miami – Online & In-Person Options',
        introParagraphs: [
          'Getting professional support should fit into your daily life.',
          'Thrive With Therapy offers flexible options for individuals looking for trauma therapy in Miami and surrounding areas.',
        ],
        cards: [
          {
            title: 'In-Person Therapy in Coral Gables',
            body: 'Meet with Vanessa M. Sierra, LMFT, in a welcoming and supportive environment at our Coral Gables practice.',
          },
          {
            title: 'Online Therapy Across Florida',
            body: 'Online therapy allows you to connect with your therapist from a private and comfortable space. It can be a convenient option if traveling to an office is difficult.',
          },
        ],
        outroParagraphs: [
          'You can discuss which option is suitable for your needs during your consultation.',
        ],
        columns: 2,
        variant: 'warm',
      },
    ],
    faqHeading: 'Frequently Asked Questions',
    faq: [
      {
        q: 'What is trauma therapy?',
        a: 'Trauma therapy is a form of professional support that helps individuals understand and work through the emotional effects of difficult or distressing experiences.',
      },
      {
        q: 'Do I need to have PTSD to start trauma therapy?',
        a: 'No. You do not need a PTSD diagnosis to seek support. Therapy may also help people dealing with difficult memories, emotional triggers, relationship challenges, or past experiences.',
      },
      {
        q: 'Can childhood experiences affect adult relationships?',
        a: 'Yes. Childhood experiences can influence how adults communicate, build trust, manage emotions, and form relationships. Therapy can help you understand these patterns.',
      },
      {
        q: 'Do I have to talk about my trauma in the first session?',
        a: 'No. You can share only what you feel comfortable discussing. Your therapist will work with you at a pace that respects your needs.',
      },
      {
        q: 'Is online trauma therapy available in Miami?',
        a: 'Yes. Thrive With Therapy offers online therapy for clients throughout Florida, along with in-person sessions in Coral Gables.',
      },
      {
        q: 'How long does trauma therapy take?',
        a: 'There is no fixed timeline. The length of therapy depends on your experiences, personal goals, and individual needs.',
      },
    ],
  },
};
