export const courses = {
  "git": {
    "name": "Git",
    "lessons": [
      {
        "title": "Your first repository",
        "intro": "A repository keeps the history of a project. Start by comparing a folder with a Git-enabled folder.",
        "setup": "You are in an empty practice directory with no Git repository.",
        "notes": [
          "The working tree is your editable files. The index is the staging area. Commits are saved snapshots.",
          "git init creates repository metadata. It does not commit your files."
        ],
        "steps": [
          {
            "task": "Create the repository.",
            "command": "git init",
            "output": "Initialized empty Git repository in /lab/project/.git/",
            "why": "The .git directory stores repository metadata and history."
          },
          {
            "task": "Inspect its starting state.",
            "command": "git status --short",
            "output": "(no output)",
            "why": "There are no working-tree changes or untracked files to report."
          }
        ],
        "check": {
          "prompt": "Does git init create a first commit?",
          "options": [
            "No",
            "Yes, an empty one",
            "Only if a remote exists"
          ],
          "answer": 0,
          "why": "The repository exists before it has any commits."
        },
        "exam": {
          "prompt": "Where does Git keep a normal repository’s local metadata?",
          "options": [
            "In the staging file itself",
            "Inside .git",
            "In the remote only"
          ],
          "answer": 1,
          "why": "A regular local working tree has a .git directory. Linked worktrees can use a .git pointer file."
        }
      },
      {
        "title": "Stage, inspect and commit",
        "intro": "A commit saves the contents you staged, which can differ from the file currently on disk.",
        "setup": "The lab gives you an untracked README.md and assumes Git identity is configured.",
        "notes": [
          "Add copies the chosen content into the index. Editing after add leaves another unstaged change.",
          "A commit records a snapshot, its parent references and metadata."
        ],
        "steps": [
          {
            "task": "Stage the readme.",
            "command": "git add README.md",
            "output": "(no output)",
            "why": "The readme is now in the index."
          },
          {
            "task": "See what the next commit would include.",
            "command": "git diff --cached",
            "output": "diff --git a/README.md b/README.md\nnew file mode 100644\n+Hello Git",
            "why": "Cached diffs compare the index with the previous commit, or an empty tree before the first commit."
          },
          {
            "task": "Create a commit.",
            "command": "git commit -m \"Add readme\"",
            "output": "[main (root-commit) 12ab345] Add readme",
            "why": "Git saved the staged snapshot."
          }
        ],
        "check": {
          "prompt": "What does git diff --cached inspect?",
          "options": [
            "Untracked filenames",
            "Staged changes",
            "Remote history"
          ],
          "answer": 1,
          "why": "The index is compared with HEAD, or the empty tree before the first commit."
        },
        "exam": {
          "prompt": "You stage a file, then edit it again. Which version does commit save?",
          "options": [
            "The staged version",
            "The latest disk version",
            "Neither until push"
          ],
          "answer": 0,
          "why": "Run git add again if the new disk changes belong in the commit."
        }
      },
      {
        "title": "Read history and understand HEAD",
        "intro": "HEAD normally identifies your current branch, whose tip identifies a commit.",
        "setup": "The branch main has two commits.",
        "notes": [
          "Log shows reachable commits. Show inspects a particular object, commonly a commit.",
          "HEAD^ is the first parent of HEAD. A merge can have multiple parents."
        ],
        "steps": [
          {
            "task": "Read a compact history.",
            "command": "git log --oneline",
            "output": "a1b2c3d Update README\n12ab345 Add readme",
            "why": "Each row shows an abbreviated commit ID and subject."
          },
          {
            "task": "Inspect the first parent of HEAD.",
            "command": "git show --stat HEAD^",
            "output": "12ab345 Add readme\n README.md | 1 +",
            "why": "The caret moves to the first parent, then show summarizes that commit."
          }
        ],
        "check": {
          "prompt": "What generally moves after committing on main?",
          "options": [
            "The tip of main",
            "All remote refs",
            "Every branch"
          ],
          "answer": 0,
          "why": "HEAD follows main, whose tip advances to the new commit."
        },
        "exam": {
          "prompt": "What is detached HEAD?",
          "options": [
            "A corrupt repository",
            "HEAD points directly to a commit",
            "A missing remote HEAD"
          ],
          "answer": 1,
          "why": "You can create a branch before leaving to keep commits easy to reference."
        }
      },
      {
        "title": "Branches and merges",
        "intro": "A branch is a movable reference to a commit. Branches allow parallel work.",
        "setup": "You are on main with a clean tree. feature is one commit ahead and main has no new commits.",
        "notes": [
          "A fast-forward can move the pointer directly because its tip is an ancestor of the other tip.",
          "Diverged histories usually need a merge commit unless combined through another strategy."
        ],
        "steps": [
          {
            "task": "Inspect the current branch.",
            "command": "git branch --show-current",
            "output": "main",
            "why": "Merge brings changes into the current branch."
          },
          {
            "task": "Merge the feature.",
            "command": "git merge feature",
            "output": "Updating 12ab345..a1b2c3d\nFast-forward",
            "why": "main advances to feature’s tip without a new merge commit."
          }
        ],
        "check": {
          "prompt": "Does a fast-forward create a merge commit?",
          "options": [
            "Always",
            "No",
            "Only on main"
          ],
          "answer": 1,
          "why": "The pointer advances along existing ancestry."
        },
        "exam": {
          "prompt": "You are on feature and run git merge main. What receives the result?",
          "options": [
            "main",
            "origin/main",
            "feature"
          ],
          "answer": 2,
          "why": "Merge updates the current branch."
        }
      },
      {
        "title": "Resolve a merge conflict",
        "intro": "A conflict asks you to choose a final file version and stage it.",
        "setup": "A merge into main stopped because two commits edited the same line in settings.txt. Before staging, the lab supplies the resolved file.",
        "notes": [
          "Conflict markers show competing content. Edit the file, verify the intended result, then stage it.",
          "Use git merge --abort during an unwanted in-progress merge, when recovery is possible."
        ],
        "steps": [
          {
            "task": "Identify the conflicted path.",
            "command": "git status --short",
            "output": "UU settings.txt",
            "why": "Both sides modified this path and Git could not automatically combine them."
          },
          {
            "task": "Stage the resolved file.",
            "command": "git add settings.txt",
            "output": "(no output)",
            "why": "Staging records your chosen resolution."
          },
          {
            "task": "Finish the merge.",
            "command": "git commit -m \"Resolve settings conflict\"",
            "output": "[main 4de5678] Resolve settings conflict",
            "why": "The merge commit records the combined history."
          }
        ],
        "check": {
          "prompt": "Are edited conflict markers enough to finish the merge?",
          "options": [
            "No, stage the resolved file",
            "Yes",
            "Only if you push"
          ],
          "answer": 0,
          "why": "Git needs the index to mark the conflicted path resolved."
        },
        "exam": {
          "prompt": "Which operation attempts to stop an in-progress merge?",
          "options": [
            "git merge --abort",
            "git revert HEAD",
            "git branch -d main"
          ],
          "answer": 0,
          "why": "The abort applies to an in-progress merge. Revert creates a new commit."
        }
      },
      {
        "title": "Remotes, fetch and pull",
        "intro": "A remote is a named repository connection. A remote-tracking branch is your local record of what you last fetched.",
        "setup": "origin/main has a new commit and your main can fast-forward.",
        "notes": [
          "Fetch updates remote-tracking refs without merging into the current branch.",
          "Pull fetches and integrates. Configuration and flags determine the strategy."
        ],
        "steps": [
          {
            "task": "Fetch the remote changes.",
            "command": "git fetch origin",
            "output": "origin/main 12ab345..a1b2c3d",
            "why": "The local origin/main pointer updates. Your main stays put."
          },
          {
            "task": "Integrate if a fast-forward is possible.",
            "command": "git merge --ff-only origin/main",
            "output": "Updating 12ab345..a1b2c3d\nFast-forward",
            "why": "The requested strategy refuses divergence."
          }
        ],
        "check": {
          "prompt": "Does fetch automatically modify your checked-out branch?",
          "options": [
            "Always",
            "No",
            "Only for origin"
          ],
          "answer": 1,
          "why": "Fetch and integration are separate operations."
        },
        "exam": {
          "prompt": "Why can a normal push be rejected as non-fast-forward?",
          "options": [
            "The local file is staged",
            "The remote tip is outside the history you are trying to push",
            "Log output uses short IDs"
          ],
          "answer": 1,
          "why": "Fetch and inspect the divergence before choosing how to integrate."
        }
      },
      {
        "title": "Restore, reset and revert",
        "intro": "Choose which layer should change and whether the old history must remain visible.",
        "setup": "A tracked README.md has a staged modification. A separate previous commit has already been published.",
        "notes": [
          "Restore can update the working tree, the index, or both depending on flags.",
          "Reset can move a branch locally and optionally update other layers. Revert creates a compensating commit."
        ],
        "steps": [
          {
            "task": "Unstage the readme while keeping its working copy.",
            "command": "git restore --staged README.md",
            "output": "(no output)",
            "why": "The index goes back to the committed version while the working tree keeps your edit."
          },
          {
            "task": "Verify what remains.",
            "command": "git status --short",
            "output": " M README.md",
            "why": "The right column marks a working-tree modification."
          }
        ],
        "check": {
          "prompt": "Which command normally suits undoing a shared commit?",
          "options": [
            "git revert",
            "git reset --hard",
            "git clean"
          ],
          "answer": 0,
          "why": "Revert preserves published history and records the undo as a new commit."
        },
        "exam": {
          "prompt": "What does git reset --soft HEAD~1 leave in place?",
          "options": [
            "Only the working tree",
            "Index and working tree",
            "Neither"
          ],
          "answer": 1,
          "why": "It moves HEAD’s branch tip without changing staged or working files."
        }
      },
      {
        "title": "Stash and ignore rules",
        "intro": "Stash temporarily saves a dirty working tree. Ignore rules help keep generated untracked files out of the index.",
        "setup": "Your tree has tracked edits and a new untracked scratch.txt.",
        "notes": [
          "By default stash excludes untracked files. Use -u to include untracked files.",
          "A .gitignore entry does not change the tracking status of an already tracked file."
        ],
        "steps": [
          {
            "task": "Temporarily save both tracked and untracked work.",
            "command": "git stash push -u",
            "output": "Saved working directory and index state",
            "why": "The stash records the changes and the new file."
          },
          {
            "task": "List the stash.",
            "command": "git stash list",
            "output": "stash@{0}: WIP on main",
            "why": "The newest stash is numbered zero."
          },
          {
            "task": "Restore it while retaining the stash entry.",
            "command": "git stash apply",
            "output": "Restored changes and scratch.txt",
            "why": "Apply keeps the entry. A successful pop also drops it."
          }
        ],
        "check": {
          "prompt": "Does plain git stash push include untracked files?",
          "options": [
            "Yes",
            "No",
            "Only files named scratch.txt"
          ],
          "answer": 1,
          "why": "Use -u for untracked files. Ignored files are separate."
        },
        "exam": {
          "prompt": "A file was committed before adding it to .gitignore. Does that rule untrack it?",
          "options": [
            "Yes",
            "Only after fetch",
            "No"
          ],
          "answer": 2,
          "why": "To untrack while keeping the file locally, remove its index entry and commit the removal."
        }
      },
      {
        "title": "Rebase and cherry-pick",
        "intro": "Both can apply changes as new commits. Rebase recreates commits on a new base, while cherry-pick selects particular commits.",
        "setup": "Your topic branch has a private commit. main has moved forward.",
        "notes": [
          "Rebase is useful for a linear topic history. Recreated commits have new IDs.",
          "Avoid rewriting shared branches without coordination."
        ],
        "steps": [
          {
            "task": "Confirm the branch you will rebase.",
            "command": "git branch --show-current",
            "output": "topic",
            "why": "Rebase acts on the current branch here."
          },
          {
            "task": "Replay the topic work on updated main.",
            "command": "git rebase main",
            "output": "Successfully rebased and updated refs/heads/topic.",
            "why": "Your patch is applied as a new commit on top of main."
          }
        ],
        "check": {
          "prompt": "What typically happens to the IDs of replayed commits?",
          "options": [
            "They change",
            "They remain fixed",
            "They become tags"
          ],
          "answer": 0,
          "why": "The commit objects have different parents and therefore different identities."
        },
        "exam": {
          "prompt": "You want one fix from another branch without its full history. Which command fits?",
          "options": [
            "git fetch --all",
            "git cherry-pick <commit>",
            "git reset --soft"
          ],
          "answer": 1,
          "why": "Cherry-pick applies the selected commit’s change onto the current branch."
        }
      },
      {
        "title": "Recover local work with reflog",
        "intro": "The reflog records local ref movements, which can help you locate a commit after a mistaken branch move.",
        "setup": "A mistake moved main to an older commit. The reflog still records the previous tip.",
        "notes": [
          "Reflogs are local and can expire. Create a branch to hold a commit you recover.",
          "Tags name particular commits. Branch tips can advance when you commit."
        ],
        "steps": [
          {
            "task": "Inspect recent HEAD movement.",
            "command": "git reflog -3",
            "output": "12ab345 HEAD@{0}: reset: moving to HEAD~1\na1b2c3d HEAD@{1}: commit: Keep me",
            "why": "The previous commit ID is still visible."
          },
          {
            "task": "Create a rescue branch at the lost tip.",
            "command": "git branch rescue a1b2c3d",
            "output": "(no output)",
            "why": "The new branch references the commit without moving main."
          }
        ],
        "check": {
          "prompt": "Does a reflog automatically appear on another clone?",
          "options": [
            "Yes",
            "No",
            "Only if you pull twice"
          ],
          "answer": 1,
          "why": "Each clone records its own local ref movements."
        },
        "exam": {
          "prompt": "What is a low-impact first step after finding a lost commit ID?",
          "options": [
            "Run reset --hard immediately",
            "Delete the old branch",
            "Create a rescue branch at that ID"
          ],
          "answer": 2,
          "why": "Creating that branch preserves the commit without changing the currently checked-out files."
        }
      }
    ]
  },
  "linux": {
    "name": "Linux and Bash",
    "lessons": [
      {
        "title": "Your first shell commands",
        "intro": "A terminal displays text. A shell reads your command and runs a program or built-in command.",
        "setup": "You start in /home/learner.",
        "notes": [
          "pwd prints your current directory. ls lists entries. cd changes the shell’s current directory.",
          "A dash introduces many command options. Each program decides which options it supports."
        ],
        "steps": [
          {
            "task": "Find your current directory.",
            "command": "pwd",
            "output": "/home/learner",
            "why": "Relative paths start here."
          },
          {
            "task": "List entries including hidden dotfiles.",
            "command": "ls -a",
            "output": ".  ..  .profile  notes  projects",
            "why": "A leading dot hides an entry from normal ls output."
          },
          {
            "task": "Move to projects.",
            "command": "cd projects",
            "output": "(no output)",
            "why": "The shell changes its working directory."
          }
        ],
        "check": {
          "prompt": "What does pwd print?",
          "options": [
            "Current working directory",
            "Username",
            "Home directory in every case"
          ],
          "answer": 0,
          "why": "It follows changes to the current directory."
        },
        "exam": {
          "prompt": "Which normally reveals hidden dotfiles?",
          "options": [
            "ls",
            "ls -a",
            "pwd"
          ],
          "answer": 1,
          "why": "The -a flag includes names beginning with a dot."
        }
      },
      {
        "title": "Paths and file operations",
        "intro": "An absolute path starts at /. A relative path starts at your current directory.",
        "setup": "You have notes.txt in /home/learner.",
        "notes": [
          ". names the current directory. .. names its parent. Bash expands unquoted ~ at the start of a word to your home directory.",
          "Copy creates another file. Move changes a name or location. Either can overwrite a destination."
        ],
        "steps": [
          {
            "task": "Create a directory.",
            "command": "mkdir archive",
            "output": "(no output)",
            "why": "The new directory is under the current path."
          },
          {
            "task": "Copy notes into it.",
            "command": "cp notes.txt archive/",
            "output": "(no output)",
            "why": "Both copies exist."
          },
          {
            "task": "Rename the copy.",
            "command": "mv archive/notes.txt archive/old-notes.txt",
            "output": "(no output)",
            "why": "The archive copy now has the new name."
          }
        ],
        "check": {
          "prompt": "From /home/learner, where does ../ point?",
          "options": [
            "/home",
            "/",
            "/home/learner/home"
          ],
          "answer": 0,
          "why": "One .. moves to the parent."
        },
        "exam": {
          "prompt": "Which leaves the original file at its path by default?",
          "options": [
            "mv",
            "cp",
            "rmdir"
          ],
          "answer": 1,
          "why": "cp creates a copy."
        }
      },
      {
        "title": "Read and search text",
        "intro": "Use text tools to inspect parts of files and select matching lines.",
        "setup": "events.log contains INFO and ERROR lines.",
        "notes": [
          "head and tail display lines from the start and end. grep selects matching lines.",
          "Use grep -F for fixed strings and grep -E for extended regular expressions."
        ],
        "steps": [
          {
            "task": "Show the first two lines.",
            "command": "head -n 2 events.log",
            "output": "INFO Boot\nERROR Disk full",
            "why": "The -n argument sets the number of lines."
          },
          {
            "task": "Find ERROR lines and their line numbers.",
            "command": "grep -n ERROR events.log",
            "output": "2:ERROR Disk full\n4:ERROR Retry failed",
            "why": "The -n flag includes source line numbers."
          }
        ],
        "check": {
          "prompt": "What does grep -v select?",
          "options": [
            "Lines that match twice",
            "Lines that do not match",
            "Line numbers only"
          ],
          "answer": 1,
          "why": "The -v flag inverts selection."
        },
        "exam": {
          "prompt": "What does grep -F \".\" search for?",
          "options": [
            "A literal dot",
            "Any character",
            "A hidden directory"
          ],
          "answer": 0,
          "why": "-F treats the pattern as a fixed string."
        }
      },
      {
        "title": "Pipes, streams and redirection",
        "intro": "Standard input, output and error are separate streams. The shell can connect them.",
        "setup": "events.log has two ERROR lines. results.txt does not exist.",
        "notes": [
          "A pipe normally sends standard output to the next command’s standard input.",
          "> creates or truncates a file. >> appends. 2> redirects standard error."
        ],
        "steps": [
          {
            "task": "Count matching lines.",
            "command": "grep ERROR events.log | wc -l",
            "output": "2",
            "why": "wc receives the lines printed by grep."
          },
          {
            "task": "Save the count to a file.",
            "command": "grep ERROR events.log | wc -l > results.txt",
            "output": "(no terminal output)",
            "why": "The shell routes the right-hand command’s output to the file."
          },
          {
            "task": "Read it back.",
            "command": "cat results.txt",
            "output": "2",
            "why": "The file contains the saved count."
          }
        ],
        "check": {
          "prompt": "Which operator appends?",
          "options": [
            ">>",
            ">",
            "2>"
          ],
          "answer": 0,
          "why": "The append operator preserves previous contents."
        },
        "exam": {
          "prompt": "Why can cmd > out 2>&1 differ from cmd 2>&1 > out?",
          "options": [
            "Redirections are evaluated from left to right",
            "They are always equivalent",
            "Both discard standard error"
          ],
          "answer": 0,
          "why": "Descriptor 2 is copied from where descriptor 1 points at that moment."
        }
      },
      {
        "title": "Permissions and ownership",
        "intro": "Read permissions in three groups for owner, group and others.",
        "setup": "report.txt belongs to learner and has mode 644.",
        "notes": [
          "For regular files r=4, w=2, x=1. Add the bits in a group for the octal digit.",
          "Directory execute allows traversal. Creating or deleting entries generally needs write and execute on the parent directory."
        ],
        "steps": [
          {
            "task": "Inspect its mode.",
            "command": "ls -l report.txt",
            "output": "-rw-r--r-- 1 learner learner 120 Nov 1 09:00 report.txt",
            "why": "The initial dash is the file type. The next nine positions are permissions."
          },
          {
            "task": "Give only the owner read and write permission.",
            "command": "chmod 600 report.txt",
            "output": "(no output)",
            "why": "The mode is now rw-------."
          }
        ],
        "check": {
          "prompt": "What does mode 640 mean?",
          "options": [
            "Owner rw, group r, others none",
            "Everyone rw",
            "Owner x, others r"
          ],
          "answer": 0,
          "why": "6 is 4+2 and 4 is read."
        },
        "exam": {
          "prompt": "Which permission allows directory traversal?",
          "options": [
            "x",
            "w",
            "r alone"
          ],
          "answer": 0,
          "why": "For directories, x is search or traversal permission."
        }
      },
      {
        "title": "Find files and understand globbing",
        "intro": "The shell and find can both match patterns. Quoting changes which one receives the pattern.",
        "setup": "There is an app.log in the current directory and old/debug.log below it.",
        "notes": [
          "find walks the directory tree. -type f restricts matches to regular files.",
          "Quotes around a find pattern prevent early shell expansion."
        ],
        "steps": [
          {
            "task": "Find regular log files recursively.",
            "command": "find . -type f -name \"*.log\"",
            "output": "./app.log\n./old/debug.log",
            "why": "find matches the pattern against names it visits."
          },
          {
            "task": "Match log files only in the current directory.",
            "command": "ls *.log",
            "output": "app.log",
            "why": "The shell expands this glob against names in the working directory."
          }
        ],
        "check": {
          "prompt": "Why quote the argument to find -name?",
          "options": [
            "Let find match it",
            "Disable find matching",
            "Force case-insensitive matching"
          ],
          "answer": 0,
          "why": "Quoting prevents early glob expansion."
        },
        "exam": {
          "prompt": "What does -type f select?",
          "options": [
            "Any file tree",
            "Regular files",
            "Directories only"
          ],
          "answer": 1,
          "why": "find filters by the file type."
        }
      },
      {
        "title": "Processes, jobs and signals",
        "intro": "A process is a running program instance. It has a process ID called a PID.",
        "setup": "PID 4200 is a simulated sleep process.",
        "notes": [
          "ps displays processes. jobs displays jobs managed by the current shell.",
          "kill sends a signal. SIGTERM asks a process to terminate. SIGKILL cannot be caught or ignored."
        ],
        "steps": [
          {
            "task": "Inspect process 4200.",
            "command": "ps -p 4200",
            "output": "PID TTY      TIME CMD\n4200 pts/0    00:00:00 sleep",
            "why": "The command column identifies the process."
          },
          {
            "task": "Ask the simulated process to stop.",
            "command": "kill -TERM 4200",
            "output": "(no output)",
            "why": "Signal delivery does not promise instant termination."
          }
        ],
        "check": {
          "prompt": "Does kill always send SIGKILL?",
          "options": [
            "Yes",
            "No, the usual default is SIGTERM",
            "Only for numeric PIDs"
          ],
          "answer": 1,
          "why": "You can select the signal explicitly."
        },
        "exam": {
          "prompt": "Why try SIGTERM before SIGKILL?",
          "options": [
            "The target can handle the request and clean up",
            "It gives the program admin rights",
            "It pauses execution without requesting termination"
          ],
          "answer": 0,
          "why": "SIGKILL gives the target no opportunity to run cleanup."
        }
      },
      {
        "title": "Environment, quoting and exit status",
        "intro": "The shell expands arguments before running a command and records a status when it finishes.",
        "setup": "The examples use Bash. HOME is /home/learner.",
        "notes": [
          "Double quotes preserve ordinary variable expansion as one argument. Single quotes suppress parameter expansion.",
          "export marks a variable for inheritance by child processes. Exit status zero generally means success."
        ],
        "steps": [
          {
            "task": "Expand HOME inside double quotes.",
            "command": "echo \"$HOME\"",
            "output": "/home/learner",
            "why": "The shell substitutes HOME before running echo."
          },
          {
            "task": "Run a known failing command.",
            "command": "false",
            "output": "(no output)",
            "why": "false exits with status 1."
          },
          {
            "task": "Show that exit status.",
            "command": "echo $?",
            "output": "1",
            "why": "The shell expands $? to the previous command or pipeline status."
          }
        ],
        "check": {
          "prompt": "What does echo '$HOME' print in Bash?",
          "options": [
            "$HOME",
            "The working directory",
            "The expanded path"
          ],
          "answer": 0,
          "why": "Single quotes prevent parameter expansion."
        },
        "exam": {
          "prompt": "Does NAME=Alisha automatically export a previously unexported variable?",
          "options": [
            "Yes",
            "No",
            "Only if uppercase"
          ],
          "answer": 1,
          "why": "Use export NAME to mark it for inheritance."
        }
      },
      {
        "title": "Storage, links and archives",
        "intro": "A filename can reference a filesystem object directly or point to another path.",
        "setup": "data.txt exists and you will create two kinds of links.",
        "notes": [
          "A hard link references the same inode on the same filesystem. A symbolic link stores a path and can become dangling.",
          "df reports filesystem capacity. du estimates usage by files and directories. tar bundles files, optionally with compression."
        ],
        "steps": [
          {
            "task": "Create a hard link.",
            "command": "ln data.txt second.txt",
            "output": "(no output)",
            "why": "Both names now refer to the same inode."
          },
          {
            "task": "Create a symbolic link.",
            "command": "ln -s data.txt shortcut.txt",
            "output": "(no output)",
            "why": "The new link points to a pathname."
          },
          {
            "task": "Compare inode numbers.",
            "command": "ls -li data.txt second.txt shortcut.txt",
            "output": "3100 ... data.txt\n3100 ... second.txt\n3101 ... shortcut.txt -> data.txt",
            "why": "The two hard-linked names share an inode."
          }
        ],
        "check": {
          "prompt": "What happens to a symlink if its target path disappears?",
          "options": [
            "It can dangle",
            "It follows a renamed file automatically",
            "It becomes a hard link"
          ],
          "answer": 0,
          "why": "The stored path may stop resolving."
        },
        "exam": {
          "prompt": "Which reports space available on a mounted filesystem?",
          "options": [
            "du",
            "df",
            "tar"
          ],
          "answer": 1,
          "why": "Use df for filesystem capacity and available space."
        }
      },
      {
        "title": "Bash conditions and troubleshooting",
        "intro": "Combine commands by testing their exit status. Trace the left side before the right.",
        "setup": "Bash is running and report.txt exists.",
        "notes": [
          "Use && to run the next command on success. Use || to run the next command on failure.",
          " runs it on failure.",
          "A pipeline normally reports the status of its last command. Bash pipefail changes that behavior."
        ],
        "steps": [
          {
            "task": "Print a message only if a regular file exists.",
            "command": "test -f report.txt && echo found",
            "output": "found",
            "why": "The successful test allows the second command to run."
          },
          {
            "task": "Give a fallback when a check fails.",
            "command": "test -f missing.txt || echo missing",
            "output": "missing",
            "why": "The failed test allows the fallback to run."
          }
        ],
        "check": {
          "prompt": "Does the right side of && run if the left side fails?",
          "options": [
            "Yes",
            "No",
            "It depends on stdout"
          ],
          "answer": 1,
          "why": "The operator checks exit status."
        },
        "exam": {
          "prompt": "Without pipefail, what status does false piped to true produce in Bash?",
          "options": [
            "1",
            "0",
            "The number of commands"
          ],
          "answer": 1,
          "why": "The pipeline returns the last command’s status by default."
        }
      }
    ]
  }
}
