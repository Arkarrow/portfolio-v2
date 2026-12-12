// One entry per project. Adding one here creates its page, its support page and its row in /work/.
//   featured true to show the project on the yellow handheld of the home page. With several, arrows appear.
//   line     one sentence, shown in the list and on the handheld
//   seoTitle, seoDescription   what search engines and link previews show for the project page
//   category, os               used in the structured data that describes the app to search engines
//   stack    the platform shown under the article
//   lead     the hook under the title
//   body     the description, one string per paragraph
//   why      why the product is positioned this way: [short claim, explanation]
//   shots    [file in /public/work without extension, alt text]
//   links    links[0] is the main button; `cta` overrides its label
//   faq      [question, answer] for the support page.
//            A project without `faq` gets no support page here.
//   policy   the app's privacy policy, shown at /<slug>/privacy/: a summary, then sections with
//            paragraphs (`p`), bullet points (`list`) and closing paragraphs (`after`)
//   support  an outside help page, used instead of a support page here (Period. has its own site)
export const projects = [
  {
    "slug": "period",
    "name": "Period.",
    "featured": true,
    "line": "one question a day that splits the room",
    "seoTitle": "Period., the daily debate app",
    "seoDescription": "Period. asks one divisive question a day. Hold to vote yes or no, see how the world splits by country, gender and age, then defend your side. On iOS and Android.",
    "category": "SocialNetworkingApplication",
    "os": "iOS, Android",
    "role": "Design and build",
    "stack": "iOS & Android",
    "lead": "One question a day that divides people. Hold to vote yes or no, and your vote is sealed.",
    "body": [
      "Every day a new question drops and you have 24 hours to take a side. Then you watch the world split in real time, by country, gender and age, and you find out whether you landed with the majority or against it.",
      "If you want more, the debate is open: post your take, reply, react. The sharpest argument rises to the top.",
      "It runs in French, English, Spanish and Italian. I design it, build it, and run the content console behind it."
    ],
    "why": [
      [
        "No feed.",
        "A feed has no end. Period. gives you one question, one verdict, and then it is over until tomorrow. The product is judged on whether people come back the next day, not on how long they stay."
      ],
      [
        "Vote before you read.",
        "Everyone declares a position before seeing a single argument. It keeps people honest, and it gives Period. something a social network cannot have: it knows which arguments actually changed someone’s mind. That is what ranks the debate."
      ]
    ],
    "shots": [
      [
        "period-1",
        "Period: the question of the day, hold to vote"
      ],
      [
        "period-2",
        "Period: where you stand, by country and gender"
      ],
      [
        "period-3",
        "Period: the debate thread"
      ]
    ],
    "links": [
      {
        "label": "onperiod.app",
        "href": "https://onperiod.app"
      }
    ],
    "support": "https://onperiod.app/aide"
  },
  {
    "slug": "yaletown",
    "name": "Yaletown",
    "line": "learn English by saying it, with feedback on your accent",
    "seoTitle": "Yaletown, learn English by speaking it",
    "seoDescription": "Yaletown is an iPhone app for spoken English: 626 real-life phrases, spaced repetition, and pronunciation feedback analysed on your phone, with a Canadian accent.",
    "category": "EducationalApplication",
    "os": "iOS",
    "role": "Design and build",
    "stack": "iOS",
    "lead": "Learn the English you actually say. Every card is spoken out loud, and your phone listens to the answer.",
    "body": [
      "Tap Speak and say it. Yaletown checks every word, then compares your rhythm, intonation and stressed syllables with a native voice and gives you one concrete thing to fix.",
      "There are 626 real-life phrases on a 12-week path, from introducing yourself to job interviews, housing and small talk, and 5,745 words with definitions and examples. A missed card comes back in ten minutes, an easy one later and later.",
      "Two Canadian voices, an interface in 24 languages, cards translated into 22. Next up is feedback on single sounds, with a speech model I am converting to run on the phone."
    ],
    "why": [
      [
        "Say it, don’t tap it.",
        "Recognising a phrase on a screen is not the same as getting it out of your mouth in front of someone. So Yaletown is built around the moment you speak, and everything else is there to bring you back to it every day."
      ],
      [
        "On the phone, not on a server.",
        "Your voice is analysed on your iPhone and never leaves it. No account, no ads, no data collected. It is easier to practise out loud when nothing is being recorded."
      ],
      [
        "Phrases for a real move.",
        "The content is the English of daily life, read with a Vancouver accent: what you need in your first months somewhere new, not a word list."
      ]
    ],
    "shots": [
      [
        "yaletown-1",
        "Yaletown: today’s session and streak"
      ],
      [
        "yaletown-2",
        "Yaletown: pronunciation feedback on rhythm, intonation and stress"
      ],
      [
        "yaletown-3",
        "Yaletown: a phrase card"
      ]
    ],
    "links": [],
    "faq": [
      [
        "Is my voice recorded?",
        "No. Everything is analysed on your iPhone. Nothing is sent and nothing is stored."
      ],
      [
        "How do I keep my progress on a new phone?",
        "Your progress syncs through iCloud. Sign in with the same Apple account and it comes back. There is no Yaletown account to create."
      ],
      [
        "Which languages are available?",
        "The interface is in 24 languages and the cards are translated into 22."
      ]
    ],
    "policy": {
      "updated": "12 December 2026",
      "summary": "Yaletown collects no data. Nothing you do in the app is sent to me or to anyone else.",
      "sections": [
        {
          "h": "What Yaletown collects",
          "p": [
            "Nothing. There is no account to create, no advertising, no analytics and no tracking. The app does not talk to any server of mine."
          ]
        },
        {
          "h": "Your voice",
          "p": [
            "When you tap Speak, the microphone listens so the app can check your pronunciation. Speech recognition and the analysis of your rhythm, intonation and stress run entirely on your iPhone. The app requires on-device recognition, so your audio is not sent to Apple or to anyone else, and it is not recorded or kept once the check is done."
          ]
        },
        {
          "h": "Your progress",
          "p": [
            "Your streak, your cards and your settings are stored on your device. If iCloud is turned on, they are also synced through your own iCloud account so they follow you from one device to another. That data stays in your Apple account: I cannot see it. You can turn this off in the iOS settings for iCloud."
          ]
        },
        {
          "h": "Permissions",
          "p": [
            "Yaletown asks for two permissions, and only when you first tap Speak."
          ],
          "list": [
            "Microphone, to hear your answer.",
            "Speech recognition, to check each word on the device."
          ],
          "after": [
            "You can refuse both. The cards, the audio and the spaced repetition keep working without them."
          ]
        },
        {
          "h": "Children",
          "p": [
            "Yaletown does not collect personal data from anyone, children included."
          ]
        },
        {
          "h": "Changes",
          "p": [
            "If this policy changes, the new version will be published on this page with a new date."
          ]
        },
        {
          "h": "Contact",
          "p": [
            "Questions about this policy or about your data: jules.levassort@gmail.com. I answer myself.",
            "The app is published by Jules Levassort, Paris, France."
          ]
        }
      ]
    }
  },
  {
    "slug": "kroak",
    "name": "Kroak",
    "line": "a personal finance app that never lectures you",
    "seoTitle": "Kroak, personal finance without the guilt",
    "seoDescription": "Kroak is a personal finance app for people who find money stressful: one small gesture a day, a golden toad for company, and no lectures. Coming soon.",
    "category": "FinanceApplication",
    "role": "Design and build",
    "stack": "soon",
    "lead": "Personal finance for people who find money stressful. Kroak suggests, it never tells you what to do.",
    "body": [
      "Connect your bank, and Kroak turns your finances into one small gesture a day. Kroaky, a golden toad, keeps you company: in Korean and Chinese folklore it brings fortune through patience, not force.",
      "No red alerts and no guilt. Celebrations are generous, and only on real milestones.",
      "No Kroak, no gold."
    ],
    "why": [
      [
        "The people in between.",
        "Money apps tend to be built for one of two people: someone who needs to be told they are overspending, or someone who already has savings to invest. Kroak is for everyone in between, the people who are getting by and want to do a little better."
      ],
      [
        "Tone comes first.",
        "Budgeting is anxious enough. An app that judges you gets deleted; one that stays on your side gets opened again tomorrow. Small gestures, held over time, are what change a situation."
      ]
    ],
    "shots": [
      [
        "kroak-1",
        "Kroak: the golden toad and the app name"
      ]
    ],
    "cta": "Join the Kroak waitlist",
    "links": [
      {
        "label": "kroak.app",
        "href": "https://kroak.app"
      }
    ],
    "faq": [
      [
        "When can I get it?",
        "Kroak is not out yet. Join the waitlist at kroak.app and you will hear about the launch first."
      ],
      [
        "How does it see my accounts?",
        "Kroak connects to your bank through Powens. Write to the address above for any question about your data."
      ],
      [
        "Can I rename the toad?",
        "Yes. Kroaky is only the default name."
      ]
    ],
    "policy": {
      "updated": "28 April 2026",
      "summary": "Your most personal data (journal, feelings, photos, audio) never leaves your phone. Your banking data is read through a licensed provider so the app can work, and is never sold.",
      "note": "Kroak is not released yet. This policy describes the app as it is being built and will be updated at launch.",
      "sections": [
        {
          "h": "Banking data, through Powens",
          "list": [
            "What: your accounts and your transactions (amount, date, merchant label), to show your spending in the app.",
            "How: you connect your bank through Powens, a provider licensed by the French regulator (ACPR) under the European payment services rules. Powens keeps the access tokens. Kroak reads the data to work out your balance, your margin and your spending trend.",
            "Where: a local cache on your phone, refreshed each time you open the app. No copy on Kroak servers.",
            "How long: when you disconnect a bank, its cache is erased."
          ]
        },
        {
          "h": "Your journal (text, audio, photo, video)",
          "list": [
            "What: whatever you write or record in your Kroak journal.",
            "Where: only on your phone. Text is protected by the iOS Keychain or the Android Keystore. Audio, photo and video files stay inside the app's private storage.",
            "Cloud: none. Your journal is never sent over the internet.",
            "How long: you decide. You can delete each entry, or erase everything by signing out."
          ]
        },
        {
          "h": "Conversations with Kroak (the AI chat)",
          "list": [
            "What: your messages in the chat, together with a non-personal summary of your finances (spending categories and margin, without sensitive merchant names).",
            "Sent to: Anthropic, which provides the language model behind the chat, under Anthropic's terms for its API.",
            "Never sent: the content of your journal.",
            "How long: Kroak does not keep these conversations. Anthropic keeps them for the period set out in its own terms."
          ]
        },
        {
          "h": "Permissions",
          "list": [
            "Microphone: for voice notes in the journal, only while you record.",
            "Camera: to add a photo or a video to an entry, only when you ask.",
            "Photo library: to pick an existing photo or video.",
            "Location, while using the app: to recognise where you spend and place transactions on the spending map. Never in the background, never shared.",
            "Health: write-only. Kroak writes your minutes of mindful breathing to Apple Health and never reads your health data.",
            "Notifications: generated on the device. They never contain an amount or journal content."
          ]
        },
        {
          "h": "What Kroak never does",
          "list": [
            "No third-party analytics.",
            "No advertising.",
            "No selling of your data, in any form.",
            "No profiling for commercial purposes.",
            "No cookies and no tracking across apps.",
            "No sending of your journal outside your phone."
          ]
        },
        {
          "h": "Your rights",
          "p": [
            "Under the GDPR you can access, erase and export your data, and you can complain to the French data protection authority, the CNIL, at any time."
          ],
          "list": [
            "Access: your banking data and your journal are already visible in the app.",
            "Erasure: signing out from your profile erases the cache, the journal, the media and the settings.",
            "Portability: on request, you receive an export of the data Kroak holds, which is essentially your bank connections and your settings. The journal is already entirely on your phone."
          ]
        },
        {
          "h": "Who else is involved",
          "list": [
            "Powens, France: bank aggregation.",
            "Anthropic, United States: language model for the chat.",
            "Apple: Health data kept on the device, and notification delivery."
          ]
        },
        {
          "h": "Minors",
          "p": [
            "Kroak is not intended for people under 18. If an account turns out to belong to a minor, it is deleted."
          ]
        },
        {
          "h": "Changes",
          "p": [
            "You will be told in the app about any significant change. The current version is always on this page."
          ]
        },
        {
          "h": "Contact",
          "p": [
            "Questions, complaints or GDPR requests: jules.levassort@gmail.com. Reply within 72 hours on working days.",
            "Kroak is published by Jules Levassort, Paris, France."
          ]
        }
      ]
    }
  },
  {
    "slug": "fusion",
    "name": "Fusion",
    "line": "a card game of 2,520 questions for two",
    "seoTitle": "Fusion, a question card game for couples",
    "seoDescription": "Fusion is an iPhone card game for two: 2,520 questions across 24 themes and three intensities, from light to spicy. No score, no account, works offline.",
    "category": "LifestyleApplication",
    "os": "iOS",
    "role": "Design and build",
    "stack": "iOS",
    "lead": "A card game for two. Draw a card, ask the question, and see where the conversation goes.",
    "body": [
      "There are 2,520 questions across 24 themes and three intensities: light to break the ice, deep to get to what matters, spicy for the evenings alone. Each one is written to open a story, not to get a yes or a no.",
      "Pick an intensity, draw at random or choose a theme, and swipe for the next card. A card never comes back until the deck is finished.",
      "It works for a first month together and for a tenth year."
    ],
    "why": [
      [
        "No score, no quiz, no right answers.",
        "A game that keeps points turns a conversation into a test. Fusion hands you the question and gets out of the way."
      ],
      [
        "Nothing leaves the phone.",
        "No account, no data collected, and it works offline. The app never records what you say to each other, which is the only way questions like these get an honest answer."
      ]
    ],
    "shots": [
      [
        "fusion-1",
        "Fusion: home screen, light intensity"
      ],
      [
        "fusion-2",
        "Fusion: a question card"
      ],
      [
        "fusion-3",
        "Fusion: a card from the adult deck"
      ]
    ],
    "links": [],
    "faq": [
      [
        "Will I see the same card twice?",
        "Not until the deck is finished. Then it is reshuffled."
      ],
      [
        "How do I hide the adult deck?",
        "The spicy deck asks you to confirm you are over 18 the first time, and you can hide it from the menu."
      ],
      [
        "Which languages are available?",
        "French only for now. It works on iPhone and iPad."
      ]
    ],
    "policy": {
      "updated": "12 December 2026",
      "summary": "Fusion collects no data. It works offline and never records what you say to each other.",
      "sections": [
        {
          "h": "What Fusion collects",
          "p": [
            "Nothing. There is no account, no sign-up, no advertising, no analytics and no tracking. The app makes no network connection: everything works offline."
          ]
        },
        {
          "h": "What stays on your device",
          "p": [
            "Fusion remembers, on your device only, which cards you have already seen and a few settings, such as whether the adult deck is hidden. Deleting the app deletes all of it."
          ]
        },
        {
          "h": "Your answers",
          "p": [
            "The app only shows questions. It does not use the microphone, and it never records, stores or sends your answers."
          ]
        },
        {
          "h": "Adult content",
          "p": [
            "The spicy deck is written for adults. The app asks you to confirm you are over 18 before opening it the first time, and you can hide it from the menu."
          ]
        },
        {
          "h": "Changes",
          "p": [
            "If this policy changes, the new version will be published on this page with a new date."
          ]
        },
        {
          "h": "Contact",
          "p": [
            "Questions about this policy or about your data: jules.levassort@gmail.com. I answer myself.",
            "The app is published by Jules Levassort, Paris, France."
          ]
        }
      ]
    }
  }
];

export const contact = { email: 'jules.levassort@gmail.com', linkedin: 'https://linkedin.com/in/jlevassort', site: 'https://juleslevassort.com' };

// Who the site is about, in the format search engines read. Reused on several pages.
export const person = {
  '@type': 'Person',
  '@id': 'https://juleslevassort.com/#jules',
  name: 'Jules Levassort',
  url: 'https://juleslevassort.com/',
  jobTitle: 'Software Engineer',
  address: { '@type': 'PostalAddress', addressLocality: 'Paris', addressCountry: 'FR' },
  knowsAbout: ['Extended reality (XR)', 'Spatial computing', 'iOS development', 'Software engineering'],
  sameAs: ['https://linkedin.com/in/jlevassort'],
};

export const bare = (name) => name.replace(/\.$/, '');
