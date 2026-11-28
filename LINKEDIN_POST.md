**I asked Claude Code to build a "GPT" for my course that refuses to write answers.**

It's called slowGPT, and my non-CS bachelor's students in Python at UCPH can use it now: https://spikol.github.io/slowgpt/

You type a question, and it shows the best-matching passages from our course material, with a link to the full page. It's a static site, and the search runs in the student's browser, so their questions never leave their machine.

Three things I learned building it with Claude Code:

1. **Write a spec, not a wish.** One page: which folders to use, which to never touch, what to output.
2. **Build in stops.** "Show me the file list before you build." "Don't push until I say so."
3. **Ask it to check your claims.** It tested my student guide against the real tool and found I had promised answers about deadlines and rooms that aren't in the index.

It's not perfect, and Absalon always wins. But it's free and private, and the "slow" part is deliberate.

Code: https://github.com/spikol/slowgpt

#ClaudeCode #AIinEducation #DIKU
