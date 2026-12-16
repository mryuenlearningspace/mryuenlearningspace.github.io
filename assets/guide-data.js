/* Ding's guide prompts: one entry per page. Draft v1 for Mr Yuen to review.

   HOW TO READ IT
   - The key is the page path from the site root, without ".html".
   - intro     = the one line Ding shows when the page opens (once per visit).
   - sections  = prompts tied to a section. The key is the id of that section's heading (s1, s2, ...).
       say     = the line Ding shows the first time you scroll to that section
       check   = a question with tap answers: q = the question, options = label + reply
       actions = buttons: { label, timer: seconds, done: line when time is up }
                 or { label, jump: "s9" } to scroll to another section
   - A section with no prompt is left out. The four games get no prompts: they keep their cheering.
   - Cantonese is not used in Ding's lines on purpose, so the prompts stay short on a phone. */

window.DING_GUIDE = {

  /* ---------- Home and form pages ---------- */

  "index": {
    intro: "Which form are you in? Tap it, then pick what you are revising."
  },

  "f1/index": {
    intro: "One exam here so far. Tap it to see the material."
  },

  "f1/2026-27-term1/index": {
    intro: "Two games, ten minutes each. Do the one you are weaker at first."
  },

  "f3/index": {
    intro: "One exam here so far. Tap it to see the material."
  },

  "f3/2026-27-term1/index": {
    intro: "Two games, ten minutes each. Do the one you are weaker at first."
  },

  "f4/index": {
    intro: "Four papers. Pick the paper you are revising."
  },

  "f4/unit-2/index": {
    intro: "One game here: the email. Ten minutes, thirty rules."
  },

  /* ---------- Form 4 notes ---------- */

  "f4/listening-notes": {
    intro: "Ten short sections. Read one, then try it on a past paper.",
    sections: {
      s1: {
        say: "Seven signs. Which two do you usually miss?",
        check: {
          q: "Which sign catches you most?",
          options: [
            { label: "Changed words", reply: "Look for a word that was swapped: the file says kids, the question says teenagers. That swap is the answer." },
            { label: "Numbers and time", reply: "Say the number in words the file does not use: 40 to 50% becomes nearly half." },
            { label: "Punctuation", reply: "Brackets or a dash usually hide the extra detail the question wants." }
          ]
        }
      },
      s2: {
        say: "Say the chart out loud in 20 seconds: the change, the trend, then the biggest.",
        actions: [
          { label: "Start 20s", timer: 20, done: "Time. Now say it again without looking at the table." }
        ],
        check: {
          q: "Which letter is the big direction in one line?",
          options: [
            { label: "G", reply: "Yes: general trend." },
            { label: "C", reply: "C is the change, what moved. The trend is G." },
            { label: "M", reply: "M is max and min. The trend is G." }
          ]
        }
      },
      s5: {
        say: "Cover the right column and say the formal version out loud.",
        check: {
          q: "The data file says a bunch of. You write:",
          options: [
            { label: "a group of", reply: "Right, and keep the same part of speech." },
            { label: "many bunch", reply: "Same meaning, wrong grammar. Use a group of." }
          ]
        }
      },
      s6: {
        say: "Data file in the past, your answer in the present. Say one sentence each way."
      },
      s7: {
        say: "Stuck? Draw the six boxes and fill only what you know. Two full boxes beat a blank page."
      },
      s10: {
        say: "An old format, still good practice. Write your answers before you read the notes."
      }
    }
  },

  "f4/reading-notes": {
    intro: "Ten sections. Section 9 is a cross-check, not Mr Yuen's notes.",
    sections: {
      s2: {
        say: "The right answer is the one the passage supports, not the one that sounds sensible.",
        check: {
          q: "An option says all students must... What is it?",
          options: [
            { label: "Extreme wording", reply: "Yes. all, none, must and 100% are almost always wrong." },
            { label: "A careful answer", reply: "Look again: all and must are the warning words." }
          ]
        }
      },
      s3: {
        say: "Find the writer's stance before you read the options.",
        check: {
          q: "In theory, the plan works. Does the writer agree?",
          options: [
            { label: "No, that is not a stance", reply: "Right. In theory and allegedly are not the writer's view." },
            { label: "Yes, he supports it", reply: "In theory signals doubt. The writer has not agreed." }
          ]
        }
      },
      s4: {
        say: "Score the options before you choose. +3 is the writer's own main point.",
        check: {
          q: "An option that only repeats what other people think scores:",
          options: [
            { label: "Below zero", reply: "Yes. Other people's opinion is the common trap." },
            { label: "+1", reply: "Other people's opinion is the trap, not a mild signal." }
          ]
        }
      },
      s5: {
        say: "The answer sits beside the word nine times out of ten. Read one sentence before and one after."
      },
      s6: {
        say: "Most of the marks are the part of speech. Decide that first, then the meaning.",
        actions: [
          { label: "Start 30s", timer: 30, done: "Time. Part of speech first, then meaning." }
        ]
      },
      s8: {
        say: "Same part of speech, same meaning, none of the same words."
      },
      s9: {
        say: "This section is a cross-check by the compiler. Skip it when you revise Mr Yuen's rules."
      }
    }
  },

  "f4/writing-genres": {
    intro: "Find the words that name the text type, then open that card.",
    sections: {
      s1: {
        say: "Name the text type first. Format, tone and reader all follow from it."
      },
      s2: {
        say: "Eleven types in one table. Find yours, then read its tone and what it must have.",
        check: {
          q: "The question says write a speech. Who is the reader?",
          options: [
            { label: "The people in the room", reply: "Yes, so write to be heard: short sentences, you and we." },
            { label: "A newspaper editor", reply: "That is a letter to the editor. A speech is for the room." }
          ]
        }
      },
      s3: {
        say: "Before you read the card: who is the reader, and what do they want? Guess, then check."
      },
      s14: {
        say: "Five checks before you hand it in. Go through them in order, format first.",
        actions: [
          { label: "Back to the table", jump: "s2" }
        ]
      }
    }
  },

  "f4/official-material": {
    intro: "Everything here is free and official. Start with the sample performance.",
    sections: {
      s1: {
        say: "Sample performance first: it shows what real answers looked like."
      },
      s3: {
        say: "Do a sample paper with the clock running, then mark it against the official criteria."
      }
    }
  },

  /* ---------- Learning methods ---------- */

  "methods/brainstorming": {
    intro: "Ten minutes, six steps. Press Start when you have your question.",
    sections: {
      s2: {
        say: "Read the question twice. Circle what to write about and who you are writing for.",
        check: {
          q: "Step 1 asks you to circle two things. Which two?",
          options: [
            { label: "What to write about and who for", reply: "Yes. Those two words decide the rest of the plan." },
            { label: "The hardest words", reply: "Not the hard words. Circle the words that give you the topic and the reader." }
          ]
        },
        actions: [
          { label: "Start 60s", timer: 60, done: "One minute gone. Move to step 2." }
        ]
      },
      s3: {
        say: "Topic sentence: simple, directional, general. No detail yet."
      },
      s6: {
        say: "C, L, O. Your plan is where C is won."
      },
      s8: {
        say: "Check your plan against these numbers before you write.",
        check: {
          q: "Three points and one counter-argument give a paragraph of about:",
          options: [
            { label: "120 words", reply: "Yes, about 120." },
            { label: "200 words", reply: "Too long for one paragraph. About 120." }
          ]
        }
      }
    }
  },

  "methods/flashcards": {
    intro: "Your own mistakes are the best list. Ten to fifteen cards at a time.",
    sections: {
      s2: {
        say: "Start with step 1: open a past composition and find the words you got wrong."
      },
      s3: {
        say: "Say the word before you flip the card. That is the whole trick."
      },
      s5: {
        say: "Day 1, 2, 4, 7. The point is to come back again and again."
      }
    }
  }
};

/* Ding's two guide notices. Edit the wording here; assets/mascot.js reads these lines. */
window.DING_NOTICE = "This page stays in English on purpose. Read it in English first, and look up single words when you need to.";
window.DING_TRANSLATED = "Looks like a translator is on. Switch it off and try the English: you learn more from the sentence than from the translation. Stuck on a word? Look it up, then read the sentence again.";

