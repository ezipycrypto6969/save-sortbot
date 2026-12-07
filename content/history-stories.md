# History stories: storytelling rules (owner, 7 Dec 2026)

For the n8n storyline bot ("SaveSort storyline bot (local AI → Higgsfield)", runs on the owner's PC) and anyone writing a Sorty history story by hand. Why: the "Prison Draft Under the Romance Page" reel (Marco Polo, 7 Dec) scored 8/10 from the AI judge, but a human couldn't follow it: unnamed characters, a fight about writing style, a fact dump, and an ending that undid Sorty's rescue. Based on mr miro's study of 800 Shorts ("How to Actually Go Viral on YouTube Shorts").

The live prompts are in the workflow's "Writers (edit me)" node. Change them there and update this file to match.

**Current topic (owner, 8 Dec 2026):** the Age of Exploration and the golden age of piracy (about 1400–1730): explorers, transatlantic voyages, pirates, treasure fleets, mutinies, castaways. No conquest, colonial violence or slave-trade stories, and no more Marco Polo. Set in the workflow's Config node (`topic_focus`).

## The only test
A stranger who knows nothing about history watches once, half paying attention, maybe on mute. Can they retell it in one sentence, and would they say "wait, WHAT?" If they'd say "who is that?" or "what just happened?", it failed, however accurate it is.

## Rules
- **Real names for historical people** (Marco Polo, King John, Gutenberg). Living people: never. Say who they are in plain words the first time.
- **Plain words.** No jargon a normal viewer won't know ("Franco-Venetian", "romance" as a book genre, "Cathay", Latin). Use the modern word ("China").
- **Six steps, in order:** 1 hook = the most surprising true thing at second 0; 2 who + stakes in one line; 3 the problem (someone doubts, laughs, bins it); 4 cliffhanger at the end of Part A; 5 Sorty's aha + the twist; 6 the answer at the very end as the reward, with the last line looping back to the hook.
- **The twist** is the most jaw-dropping true consequence in the facts, usually a famous later person or event. "It changed the world" or "it was translated" is not a twist.
- **Sorty's aha leads into the true outcome.** Nothing later may cancel it ("he saved it" then "it was lost anyway" is banned).
- **One story, not a lesson.** No fact lists, at most one year said out loud, no "fun fact" ending. Cut any line that doesn't move the story.
- **Don't flip real people's roles.** The person who wrote the book down can't be the one mocking it. Doubters can be invented side characters.
- **Timing:** each 15-second part has at most 35 spoken words and 6 lines, one line per shot. The truth guard holds anything over.
- **Topics that win:** someone laughed at who was right; something ordinary that caused something huge; a clever loophole; something put aside "for later". Avoid stories everyone already knows the ending of, and tragedies.
- **The judge must retell the story as a stranger first** (shown in the approval email) and list anything confusing before it scores. Anything confusing caps "stranger understands" at 6.
- **Weak local pitches get redone.** If the best Ollama pitch scores under 7, the bot re-pitches once with the OpenAI writer.
- History truth is unchanged: every claim must come from the Wikipedia facts; legends are labelled as legends or left out.

## Make a video from an idea (owner, 8 Dec 2026)
The owner types a video idea at http://localhost:5678/form/make-video (the n8n form on his PC). The bot researches that idea, writes and judges the script, and if the owner picked "No - make the video" and the script scores 8+ it goes straight to Higgsfield, the editor and the done email. Anything under 8, or "Yes - email me first", comes to the owner's inbox for approval. Stories are real events only: never the plot of a novel, film or game.
