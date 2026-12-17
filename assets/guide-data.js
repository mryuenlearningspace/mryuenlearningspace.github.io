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
    intro: "Two games: Word Quest takes 20 minutes, Grammar Quest 10. Do the one you are weaker at first."
  },

  "f3/index": {
    intro: "One exam here so far. Tap it to see the material."
  },

  "f3/2026-27-term1/index": {
    intro: "Two games: Word Quest takes 20 minutes, Grammar Quest 10. Do the one you are weaker at first."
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
            { label: "Changed words", reply: "A changed word is a clue to recheck the meaning, not automatically the answer; kids normally means children and does not necessarily mean teenagers." },
            { label: "Numbers and time", reply: "Use an accurate equivalent: 40-50% is about two-fifths to one-half; 30% is nearly a third, not exactly a third." },
            { label: "Punctuation", reply: "Brackets or a dash may highlight extra detail; check whether that detail answers the question." }
          ]
        }
      },
      s2: {
        say: "Say the chart out loud in 20 seconds: the change, the trend, then the highest and lowest.",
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
        say: "Keep a specific past event in the past and use the present for a current fact or generalisation. Say one sentence of each kind."
      },
      s7: {
        say: "Stuck? Draw the six boxes and fill only what is relevant and supported; two relevant boxes are more useful than a blank page."
      },
      s10: {
        say: "An old format, still useful for practice. Try the page's practice tasks before reading the suggested answers; these are not the original task or official marking scheme."
      }
    }
  },

  "f4/reading-notes": {
    intro: "Eight sections. Work through them in order.",
    sections: {
      s2: {
        say: "The right answer is the one the passage supports, not the one that sounds sensible.",
        check: {
          q: "An option says all students must... What is it?",
          options: [
            { label: "Extreme wording", reply: "All, none, must and 100% are warning words, not automatic wrong answers; choose an absolute option only if the passage explicitly supports it." },
            { label: "A careful answer", reply: "All and must are warning words, but check the passage before rejecting the option." }
          ]
        }
      },
      s3: {
        say: "Find the writer's stance before you read the options.",
        check: {
          q: "In theory, the plan works. Does this sentence alone show unqualified support?",
          options: [
            { label: "No, it does not show unqualified support", reply: "Right. In theory and allegedly do not show unqualified endorsement, but the wider context determines the writer's stance." },
            { label: "Yes, he supports it", reply: "In theory limits the claim and may signal doubt; it does not demonstrate unqualified agreement, so check the wider context." }
          ]
        }
      },
      s4: {
        say: "Check the options before you choose: strong support matches the writer's own main point and the passage as a whole.",
        check: {
          q: "When the question asks for the writer's view, an option that only repeats what other people think is:",
          options: [
            { label: "A likely trap", reply: "Yes. It does not answer a question about the writer's own view unless the passage explicitly identifies that opinion as the writer's." },
            { label: "Strong evidence", reply: "Attributed opinion alone is not strong evidence of the writer's stance; check the surrounding context." }
          ]
        }
      },
      s5: {
        say: "Start with one sentence before and one after the word, then search further until the reference is clear and supported."
      },
      s6: {
        say: "Grammar and meaning both matter: identify the required grammatical form, then check that the word fits the passage's meaning.",
        actions: [
          { label: "Start 30s", timer: 30, done: "Time. Part of speech first, then meaning." }
        ]
      },
      s8: {
        say: "Fit the same grammatical slot and meaning; use a different expression from the passage when required, rather than merely repeating the target word."
      }
    }
  },

  "f4/writing-genres": {
    intro: "Find the words that name the text type, then open that card.",
    sections: {
      s1: {
        say: "Identify the text type, reader and purpose from the question; genre conventions guide format and tone, but the specific instructions take priority."
      },
      s2: {
        say: "Eleven types in one table. Find yours, then read its tone and what it must have.",
        check: {
          q: "The question says write a speech. Who is the audience?",
          options: [
            { label: "The listeners named in the question", reply: "Yes, so write to be heard: clear sentences and audience-focused language, using you and we when appropriate." },
            { label: "A newspaper editor", reply: "That is a letter to the editor. A speech addresses the listeners specified in the task, whether in a room, online or in a recording." }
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
    intro: "Use the ten-minute, six-step plan in section 2; press Start there when you have your question.",
    sections: {
      s2: {
        say: "Read the question twice. Circle what to write about and who you are writing for.",
        check: {
          q: "Step 1 asks you to circle two things. Which two?",
          options: [
            { label: "What to write about and who for", reply: "Yes. Those two details guide the rest of the plan." },
            { label: "The hardest words", reply: "Not the hard words. Circle the words that give you the topic and the reader." }
          ]
        },
        actions: [
          { label: "Start 60s", timer: 60, done: "One minute gone. Move to step 2." }
        ]
      },
      s3: {
        say: "For this method, keep the topic sentence simple and general, and let it show the paragraph's direction; save the detail for the support."
      },
      s6: {
        say: "C, L, O. Use your plan to strengthen Content: relevancy, logic and ideas."
      },
      s8: {
        say: "Use these numbers as Mr Yuen's practice targets, then adjust them to the question.",
        check: {
          q: "In Mr Yuen's practice method, three points and one counter-argument come with a rough target of how many words per body paragraph?",
          options: [
            { label: "120 words", reply: "Yes, about 120 words is the practice target, not a fixed marking rule." },
            { label: "200 words", reply: "For this practice method, the suggested target is about 120 words per body paragraph, not 200." }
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
window.DING_TRANSLATED = "Looks like a translator is on. There is not much point translating these pages: the English sentences are the practice, and they are what you will need in the exam. Stuck on a word? Look it up, then read the sentence again.";

