---
title: PPDS B2
description: Notebooks
paginate: true
marp: true

---

# Notebooks
![bg right](../images/spider_01.png)

---

# Visual Studio Code (IDE)

1. **File Format**: Python scripts are plain text files saved with a `.py` extension. They contain Python code that can be executed as a whole.
2. **Execution**: Python scripts are typically run from a command line interface or through an integrated development environment (IDE) like VSCode, PyCharm, or Sublime Text.
3. **Use Case**: Ideal for developing Python applications, scripts, and automation tools. They are also used for more complex and structured software development.
4. **Environment**: Python scripts do not inherently provide an interactive environment. They run from start to finish, and any changes require the script to be rerun entirely.
5. **Output**: Outputs are generally printed in the console, or they may manipulate files and data outside the script.
---
![bg 70%](../images/vscode.png)

---
# Jupyter Notebooks in VSC

<span style="font-size:24px;">

1. **File Format**: Jupyter notebooks are saved with a `.ipynb` extension. They combine rich text elements (Markdown) and code cells, allowing for a more interactive and visually appealing presentation.
2. **Execution**: Code in Jupyter Notebooks is run cell-by-cell, and each cell can be edited and rerun independently. This allows for more interactive exploration and experimentation.
3. **Use Case**: Jupyter notebooks are popular in data science, machine learning, scientific computing, and educational contexts. They are great for data analysis, visualization, and exploratory coding.
4. **Environment**: Provides an interactive environment. You can see the output of each code cell right below the cell after execution, which makes it easy to iterate and experiment with code snippets.
5. **Output**: Outputs, including graphs and tables, are displayed inline, right below the code cells. This makes it easier to understand and interpret the results of the code.

</span>

---
![bg 60%](../images/notebook.png)

---
# Summary:
- **Python Scripts**: More suitable for full-fledged application development and scripting.
- **Jupyter Notebooks**: Ideal for interactive data exploration, visualization, and teaching or presenting Python code and concepts.

The choice between the two depends on the your needs, such as the complexity of the code, the need for interactive exploration, and the importance of presenting the results in a readable format.

Suggest you migrate your notes to Notebooks!

---
# Install

<span style="font-size:24px;">

1. **Install Jupyter Extension** (if not automatically installed with Python extension):
   - Similarly, search for `Jupyter` in the Extensions view.
   - Find the Jupyter extension published by Microsoft and click `Install`.
2. **Reload VS Code**:
   - After installation, you might need to reload VS Code to activate the extensions.
3. **Open or Create a Jupyter Notebook**:
   - You can now create a new Jupyter Notebook by clicking on the 'New File' icon and selecting 'Jupyter Notebook', or you can open an existing `.ipynb` file.
4. **Install Python Kernel (if prompted)**:
   - If you don't have a Python interpreter selected, you will be prompted to select one. 
   - Choose a Python interpreter that has the necessary packages installed (e.g., numpy, pandas, matplotlib, etc., for data science work).
5. **Start Coding**:
   - You can now run and write code in Jupyter cells within VS Code.

</span>

---
# Additional Tips:
- **Code Execution**: Execute a cell in the notebook by clicking the play button in the cell or by pressing `Shift + Enter`.
- **Interactive Experience**: You can view outputs (including graphs) below each cell.
- **Kernel Management**: You can manage Python kernels (start, stop, switch) from the top right corner of the notebook.

Using Jupyter within VS Code combines the interactivity of Jupyter notebooks with the powerful features of VS Code, making it a convenient setup for many Python development tasks, especially in data science.