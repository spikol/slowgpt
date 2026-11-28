# Fixing `FileNotFoundError` in VS Code: run Python from your file's folder

**When you need this:** your program opens a data file by name, like `open('data.txt')`. The file is in the same folder as your code, but you still get `FileNotFoundError`.

**Why it happens:** Python looks for `data.txt` in the folder your program was *started from*, not the folder your code is in. By default, VS Code starts your program from the top folder you opened in VS Code, which may be a different one.

**The fix:** turn on one VS Code setting, so that the **Run Python File** button (▷) starts your program from the folder your code is in. You only have to do this once.

You need the **Python** extension from Microsoft for this setting to exist. If you followed the install guide, you already have it.

---

## Option A: use the Settings page (easiest)

1. Open Settings: press `Cmd+,` on Mac or `Ctrl+,` on Windows.
2. Type `python.terminal.executeInFileDir` in the search bar.
3. Tick the box for **Python › Terminal: Execute In File Dir**.

That's it. The setting works the next time you click Run, with no restart needed.

## Option B: edit `settings.json`

1. Open the Command Palette: press `Cmd+Shift+P` on Mac or `Ctrl+Shift+P` on Windows.
2. Choose **Preferences: Open User Settings (JSON)**.
3. Add this line inside the outer `{ }`:

   ```json
   "python.terminal.executeInFileDir": true
   ```

4. Save the file.

**Watch the commas.** Every entry needs a comma after it, except the last one. If you add the new line at the end, put a comma on the line *before* it:

```json
{
    "update.showReleaseNotes": false,
    "python.terminal.executeInFileDir": true
}
```

If a comma is missing, VS Code underlines the problem in red and the setting will not work.

---

## If you get `can't open file` with extra quotes in the path

**When you need this:** the Run button (▷) fails, and the command in the terminal has the file path inside two sets of quotes, like this:

```text
python3 '"/Users/you/My Course/my_program.py"'
can't open file ... [Errno 2] No such file or directory
```

**Why it happens:** there is a space somewhere in the path to your file (`My Course` in the example). Some versions of VS Code's Python tools add quotes around the path twice, so Python looks for a filename that includes the quote marks. Your code is fine.

**The fix:**

1. Open `settings.json` as described in Option B above.
2. Add this line inside the outer `{ }`, remembering the comma rule:

   ```json
   "python.useEnvironmentsExtension": false
   ```

3. Save the file.
4. Open the Command Palette (`Cmd+Shift+P` on Mac or `Ctrl+Shift+P` on Windows) and run **Developer: Reload Window**. The setting does not work until you reload.
5. Click the small arrow next to ▷, choose **Run Python File**, and check that it runs.

Afterwards, check the Python version shown in the bottom-right corner of VS Code, as it may have changed. If it is not the one you want, open the Command Palette and run **Python: Select Interpreter**.

If you still get the error, rename the folder so that the path has no spaces (for example `My_Course`), then open the renamed folder in VS Code.

---

## Good to know

- The setting only affects the **Run Python File** button (▷). If you type a command such as `python my_program.py` in the terminal yourself, go to the right folder first with `cd`.
- Settings apply to all your projects by default. To use this one in a single project only, select the **Workspace** tab at the top of the Settings page before ticking the box.
