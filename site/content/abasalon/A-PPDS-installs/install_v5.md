# Installing Python (Miniconda) and Visual Studio Code

Updated 2 November 2026

**What you will have at the end:** Python running on your own computer and Visual Studio Code (VS Code) set up to write and run Python programs. Plan for about 20-30 minutes.

**What you install, in this order:**

1. **Miniconda**: gives you Python plus `conda`, a tool for installing extra Python packages.  
2. **VS Code**: the editor where you write and run your code.  
3. **Two VS Code extensions**: Python and Jupyter.  
4. **A quick test** to check that everything works.

If something goes wrong, do not panic. Check the **Troubleshooting** section at the end, or bring your laptop to class and ask us.

---

> ## ⚠️ WINDOWS USERS: DO NOT INSTALL INTO ONEDRIVE 

> Miniconda and VS Code **must** be installed on your local `C:` drive, **not** in a OneDrive folder.

> OneDrive syncs and locks files in the background. This breaks Python installations in ways that are hard to fix later.

> **Before you start:**

> - **Pause OneDrive**: click the OneDrive cloud icon in the taskbar (bottom right) → ⚙️ Settings → **Pause syncing** → 24 hours.

> - **When the installer shows the destination folder, check it.** It should look like this:

  > ✅ `C:\Users\<your-username>\miniconda3`

  > ❌ `C:\Users\<your-username>\OneDrive\...\miniconda3`

  > If you see the word **OneDrive** anywhere in the path, change it before you click Next.

---

## Part A: Windows

> **Using Windows 10, or Windows 11 version 23H2 or older?** Anaconda is ending support for these versions, so new packages may still work but are no longer tested. Update Windows if you can. To see your version, go to **Settings → System → About**.

### A1. Download Miniconda

First, check which kind of processor you have. Go to **Settings → System → About** and look at **System type**.

- **x64-based processor** (most Intel and AMD PCs): click this link. No sign-up needed.

  [**https\://repo.anaconda.com/miniconda/Miniconda3-latest-Windows-x86\_64.exe**](https://repo.anaconda.com/miniconda/Miniconda3-latest-Windows-x86_64.exe)

- **ARM-based processor** (for example Snapdragon X laptops): click this link. No sign-up needed.

  [**https\://repo.anaconda.com/miniconda/Miniconda3-latest-Windows-arm64.exe**](https://repo.anaconda.com/miniconda/Miniconda3-latest-Windows-arm64.exe)

You can also use the official page at [https\://www\.anaconda.com/download](https://www.anaconda.com/download), but it asks you to register first.

### A2. Install Miniconda

1. Pause OneDrive (see the warning box above).

2. Double-click the downloaded `.exe` file in your Downloads folder.

3. Click **Next**, then **I Agree** to the licence.

4. Select **Just Me (recommended)**. Click **Next**.

5. **Check the destination folder.** The default is:

   `C:\Users\<your-username>\miniconda3`

   - Make sure it does **not** contain `OneDrive`.  
   - If your username contains a **space** or anything other than plain English letters and digits (for example, `C:\Users\Søren Hansen`), change the folder to `C:\miniconda3` instead. Spaces and special characters in the path cause errors later.

   Click **Next**.

6. On the **Advanced Installation Options** screen, use these settings:

| Option | Setting |
| :---- | :---- |
| Create shortcuts | ✅ Ticked |
| Add Miniconda3 to my PATH environment variable | ⬜ **Leave unticked** (the installer itself recommends this) |
| Register Miniconda3 as my default Python | ✅ Ticked |
| Clear the package cache upon completion | ✅ Ticked (saves disk space) |

7. Click **Install** and wait. This can take a few minutes.

8. Click **Next** twice, untick the two "Getting started" boxes if you like, then click **Finish**.

### A3. Check that Miniconda works

1. Open the **Start** menu and search for **Anaconda Prompt (miniconda3)**. Open it.

2. You should see `(base)` at the start of the line. This means conda is active.

3. Type this and press Enter:

```
python --version
```

   You should see something like `Python 3.14.x`.

4. Type this and press Enter:

```
where python
```

   The first line should point to your miniconda3 folder, for example `C:\Users\<your-username>\miniconda3\python.exe` or `C:\miniconda3\python.exe`. If it says **OneDrive**, see Troubleshooting.

5. Close the window.

### A4. Download and install VS Code

1. Go to [**https\://code.visualstudio.com**](https://code.visualstudio.com) and click **Download for Windows**.  
2. Open the downloaded `.exe` file.  
3. Accept the agreement and keep the default install folder.  
4. On the **Select Additional Tasks** screen, tick these:  
   - ✅ Create a desktop icon  
   - ✅ Add "Open with Code" action to Windows Explorer file context menu  
   - ✅ Add "Open with Code" action to Windows Explorer directory context menu  
   - ✅ Register Code as an editor for supported file types  
   - ✅ Add to PATH (requires shell restart)  
5. Click **Install**, then **Finish**.

Now continue with **Part C: Set up VS Code** below.

---

## Part B: Mac

### B1. Find out which kind of Mac you have

Click the **Apple menu ()** → **About This Mac**.

- If it says **Chip: Apple** followed by any name (M1, M4, A18 Pro and so on) → you have **Apple Silicon**. Use the first link below.  
- If it says **Processor: Intel** → you have an **Intel Mac**. Use the second link below.

### B2. Download Miniconda

- **Apple Silicon, most Macs from late 2020 onwards:** [**https\://repo.anaconda.com/miniconda/Miniconda3-latest-MacOSX-arm64.pkg**](https://repo.anaconda.com/miniconda/Miniconda3-latest-MacOSX-arm64.pkg)  
- **Intel Macs:** Anaconda no longer releases new versions for Intel Macs. Go to [https\://repo.anaconda.com/miniconda/](https://repo.anaconda.com/miniconda/) and find the files ending in `MacOSX-x86_64.pkg`. Download the one with the highest version number. You will get an older Python than the 3.14 shown in this guide. That is expected.

### B3. Install Miniconda

1. Double-click the downloaded `.pkg` file in your Downloads folder.

2. Click **Continue** through the introduction.

3. Click **Continue**, then **Agree** to the licence.

4. When asked where to install, keep the default (**Install for all users of this computer**). Miniconda then goes into:

   `/opt/miniconda3`

5. Click **Install** and enter your Mac password when asked.

6. Wait for it to finish, then click **Close**. You can move the installer to the Bin.

### B4. Check that Miniconda works

1. Open **Terminal** (press **Cmd \+ Space**, type `Terminal`, press Enter). If Terminal was already open, **quit it (Cmd \+ Q) and open it again**.

2. You should see `(base)` at the start of the line.

3. Type these one at a time and press Enter after each:

```
conda --version
python --version
which python
```

   You should see a conda version number, `Python 3.14.x` (older on Intel Macs), and a path that contains `miniconda3`, for example `/opt/miniconda3/bin/python`.

If you see `command not found: conda`, see Troubleshooting.

### B5. Download and install VS Code

1. Go to [**https\://code.visualstudio.com**](https://code.visualstudio.com) and click **Download for Mac** (the Universal version works on all Macs).  
2. Open your Downloads folder and double-click the `.zip` file if it has not unzipped by itself.  
3. **Drag Visual Studio Code into your Applications folder.** Do not run it from Downloads; otherwise, updates will fail.  
4. Open VS Code from Applications. If macOS asks whether you want to open an app downloaded from the internet, click **Open**.

Now continue with **Part C: Set up VS Code** below.

---

## Part C: Set up VS Code (Windows and Mac)

In the shortcuts below, **Ctrl** is for Windows and **Cmd** is for Mac.

### C1. Install the extensions

1. Open VS Code.  
2. Click the **Extensions** icon in the left sidebar (four small squares), or press **Ctrl+Shift+X** / **Cmd+Shift+X**.  
3. Search for **Python** and install the one published by **Microsoft** (blue tick). This also installs **Pylance** and the **Python Debugger** automatically. You may also see the **Python Environments** extension in the list. That is fine.  
4. Search for **Jupyter** and install the one published by **Microsoft**.  
5. **Do not install GitHub Copilot** or any other AI coding assistant. If VS Code suggests Copilot, asks you to sign in to use AI features, or shows a chat panel, close it or click **Dismiss**. In this course you learn by writing the code yourself.

### C2. Create a course folder

Create a folder for this course, for example `python-course`.

- **Windows:** put it in `C:\Users\<your-username>\python-course`, **not** inside OneDrive or a OneDrive-synced Documents folder. If you installed Miniconda into `C:\miniconda3`, use `C:\python-course` instead.  
- **Mac:** put it in your home folder, **not** Documents or Desktop, which iCloud may sync.

In VS Code: **File → Open Folder...** → choose your course folder. If VS Code asks whether you trust the authors, click **Yes, I trust the authors**.

### C3. Choose the Miniconda Python

1. Press **Ctrl+Shift+P** / **Cmd+Shift+P** to open the Command Palette.

2. Type **Python: Select Interpreter** and press Enter.

3. Choose the one that says **base** and **miniconda3**, for example:

   - Windows: `Python 3.14.x ('base') ~\miniconda3\python.exe`  
   - Windows, if you installed into `C:\miniconda3`: `Python 3.14.x ('base') C:\miniconda3\python.exe`  
   - Mac: `Python 3.14.x ('base') /opt/miniconda3/bin/python`

   On an Intel Mac, the version number will be lower.

Once a `.py` file is open, you can see and change the selected Python in the bottom-right corner of the VS Code window.

### C4. Test your setup

1. In VS Code, click **New File** next to your folder name in the Explorer and call it `hello.py`.

2. Type this code:

```py
import sys

print("Hello, World!")
print("Python is running from:", sys.executable)
```

3. Save the file (**Ctrl+S** / **Cmd+S**).

4. Click the **▶ Run** button in the top-right corner.

5. A terminal opens at the bottom. You should see:

   - `Hello, World!`  
   - a path that contains **miniconda3** (and, on Windows, **not** OneDrive).

**If you see both, you are done. 🎉**

The terminal may also show long commands containing `conda` or `python.exe` before your output. VS Code adds these automatically, so you can ignore them.

**Windows:** if you see a red error about running scripts, your program may still run, but conda is not set up yet. See the script error entry in **Troubleshooting**.

---

## Where Miniconda lives (quick reference)

| Computer | Expected install folder |
| :---- | :---- |
| Windows (default) | `C:\Users\<your-username>\miniconda3` |
| Windows (username with spaces or non-English letters) | `C:\miniconda3` |
| Mac (graphical installer) | `/opt/miniconda3` |
| Mac (older or command-line install) | `/Users/<your-username>/miniconda3` |

**Windows: never** `C:\Users\<your-username>\OneDrive\...`

---

## Troubleshooting

**Windows: I installed Miniconda into OneDrive by mistake.** Uninstall it: **Settings → Apps → Installed apps → Miniconda3 → Uninstall**. Pause OneDrive, then install again from step A2 and check the destination folder carefully.

**Windows: typing `python` opens the Microsoft Store.** Windows has a fake "python" shortcut. Turn it off: **Settings → Apps → Advanced app settings → App execution aliases**, then switch off **python.exe** and **python3.exe**. Use the **Anaconda Prompt** or VS Code for Python.

**Windows: the VS Code terminal shows a red script error, or says `conda` is not recognised.**

You may see a message like this, even though your program still runs:

```
conda-hook.ps1 cannot be loaded because running scripts is disabled on this system.
conda : The term 'conda' is not recognized as the name of a cmdlet...
```

Your Python install is fine. PowerShell, the program behind the VS Code terminal, is blocking conda's start-up script. To fix it:

1. Open **PowerShell** from the Start menu. You do not need to run it as administrator.  
2. Type this, press Enter, and type `Y` if asked to confirm:

   ```
   Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
   ```

3. Close PowerShell and open **Anaconda Prompt (miniconda3)** from the Start menu.  
4. Type `conda init powershell` and press Enter.  
5. Close and reopen VS Code.  
6. Click the **▶ Run** button again. You should now see `(base)` at the start of the terminal line and no red error.

If step 2 is blocked, for example on a computer managed by your workplace, use Command Prompt instead. In VS Code, press **Ctrl+Shift+P**, choose **Terminal: Select Default Profile**, then choose **Command Prompt**. Close and reopen VS Code.

**Mac: `command not found: conda`.** In Terminal, type this and press Enter, then quit and reopen Terminal:

```
/opt/miniconda3/bin/conda init zsh
```

If you installed into your home folder instead, use `~/miniconda3/bin/conda init zsh`.

**conda asks me to accept the Terms of Service.** When you install packages for the first time, conda may ask whether you accept Anaconda's Terms of Service. Type `a` and press Enter to accept. If conda shows an error instead, copy the `conda tos accept ...` commands from the message and run them.

**VS Code does not show the miniconda3 Python in the list.** Close and reopen VS Code, then try **Python: Select Interpreter** again. If it still does not appear, choose **Enter interpreter path...** and paste the path from the quick-reference table above, adding `\python.exe` (Windows) or `/bin/python` (Mac) at the end.

**Still stuck?** Take a screenshot of the error and bring your laptop to class. We will fix it together.

---

## Visual steps

[https\://www\.anaconda.com/docs/getting-started/miniconda/install/windows-gui-install](https://www.anaconda.com/docs/getting-started/miniconda/install/windows-gui-install)

[https\://www\.anaconda.com/docs/getting-started/miniconda/install/mac-gui-install](https://www.anaconda.com/docs/getting-started/miniconda/install/mac-gui-install)

  > 

---

### Optional background reading

- [Python environments in VS Code](https://code.visualstudio.com/docs/python/environments) (official VS Code documentation)  
- [Video walkthrough](https://youtu.be/U3VAqCTujpg?si=xMDyO6SDmojYn0kt) (YouTube, so no warranty\! Where the video and these instructions differ, follow these instructions.)