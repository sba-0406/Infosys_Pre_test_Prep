export const linuxCommandGroups = [
  {
    "title": "Navigation, files and directories",
    "environment": "Common Linux userland",
    "entries": [
      {
        "command": "pwd",
        "purpose": "Print the working directory",
        "example": "pwd -P"
      },
      {
        "command": "cd",
        "purpose": "Change directory",
        "example": "cd .."
      },
      {
        "command": "ls",
        "purpose": "List directory contents",
        "example": "ls -lah"
      },
      {
        "command": "tree",
        "purpose": "Show a directory tree",
        "example": "tree -L 2 ."
      },
      {
        "command": "mkdir",
        "purpose": "Create directories",
        "example": "mkdir -p practice/logs"
      },
      {
        "command": "rmdir",
        "purpose": "Remove an empty directory",
        "example": "rmdir practice/empty"
      },
      {
        "command": "touch",
        "purpose": "Create an empty file if absent or update timestamps",
        "example": "touch notes.txt"
      },
      {
        "command": "cp",
        "purpose": "Copy files or directories",
        "example": "cp -i notes.txt notes.copy.txt"
      },
      {
        "command": "mv",
        "purpose": "Move or rename files",
        "example": "mv -i draft.txt notes.txt"
      },
      {
        "command": "rm",
        "purpose": "Remove file entries",
        "example": "man rm"
      },
      {
        "command": "ln",
        "purpose": "Create hard or symbolic links",
        "example": "ln -s notes.txt shortcut.txt"
      },
      {
        "command": "readlink",
        "purpose": "Print the target of a symbolic link",
        "example": "readlink shortcut.txt"
      },
      {
        "command": "realpath",
        "purpose": "Resolve a pathname to an absolute path",
        "example": "realpath notes.txt"
      },
      {
        "command": "basename",
        "purpose": "Extract the last path component",
        "example": "basename /var/log/app.log"
      },
      {
        "command": "dirname",
        "purpose": "Extract the directory component",
        "example": "dirname /var/log/app.log"
      },
      {
        "command": "stat",
        "purpose": "Inspect file metadata",
        "example": "stat notes.txt"
      },
      {
        "command": "file",
        "purpose": "Identify likely file type",
        "example": "file notes.txt"
      },
      {
        "command": "mktemp",
        "purpose": "Create a uniquely named temporary file or directory",
        "example": "mktemp -d"
      },
      {
        "command": "find",
        "purpose": "Walk a directory tree and filter results",
        "example": "find . -type f -name \"*.txt\""
      },
      {
        "command": "locate",
        "purpose": "Search a filename database",
        "example": "locate notes.txt"
      },
      {
        "command": "updatedb",
        "purpose": "Refresh a locate database",
        "example": "man updatedb"
      },
      {
        "command": "namei",
        "purpose": "Show how a path resolves component by component",
        "example": "namei -l /var/log"
      },
      {
        "command": "install",
        "purpose": "Copy files while setting attributes",
        "example": "install -m 644 notes.txt notes.copy.txt"
      },
      {
        "command": "rsync",
        "purpose": "Copy or synchronize files with a preview option",
        "example": "rsync -avn source/ destination/"
      },
      {
        "command": "dd",
        "purpose": "Copy bytes in configurable blocks",
        "example": "man dd"
      },
      {
        "command": "truncate",
        "purpose": "Set file size",
        "example": "man truncate"
      },
      {
        "command": "shred",
        "purpose": "Overwrite a file as a best-effort erasure step",
        "example": "man shred"
      },
      {
        "command": "sync",
        "purpose": "Flush pending writes",
        "example": "man sync"
      }
    ]
  },
  {
    "title": "Read, search and transform text",
    "environment": "Common Linux userland. Options can vary with the installed implementation.",
    "entries": [
      {
        "command": "cat",
        "purpose": "Print or concatenate files",
        "example": "cat first.txt second.txt"
      },
      {
        "command": "tac",
        "purpose": "Print input in reverse line order",
        "example": "tac notes.txt"
      },
      {
        "command": "less",
        "purpose": "Page through text",
        "example": "less notes.txt"
      },
      {
        "command": "more",
        "purpose": "Page through text",
        "example": "more notes.txt"
      },
      {
        "command": "head",
        "purpose": "Read the first lines",
        "example": "head -n 5 notes.txt"
      },
      {
        "command": "tail",
        "purpose": "Read the last lines or follow additions",
        "example": "tail -n 20 app.log"
      },
      {
        "command": "grep",
        "purpose": "Select matching lines",
        "example": "grep -Ein \"error|warn\" app.log"
      },
      {
        "command": "rg",
        "purpose": "Search text recursively with ripgrep",
        "example": "rg -n \"ERROR\" ."
      },
      {
        "command": "sed",
        "purpose": "Transform text as a stream",
        "example": "sed -n '2,5p' notes.txt"
      },
      {
        "command": "awk",
        "purpose": "Process records and fields",
        "example": "awk -F, '{print $1}' data.csv"
      },
      {
        "command": "cut",
        "purpose": "Extract columns, bytes or delimited fields",
        "example": "cut -d, -f1,3 data.csv"
      },
      {
        "command": "paste",
        "purpose": "Join lines side by side",
        "example": "paste names.txt scores.txt"
      },
      {
        "command": "join",
        "purpose": "Join two files by a common sorted field",
        "example": "join users.sorted scores.sorted"
      },
      {
        "command": "sort",
        "purpose": "Sort text, optionally by numeric fields",
        "example": "sort -n scores.txt"
      },
      {
        "command": "uniq",
        "purpose": "Collapse or count adjacent duplicate lines",
        "example": "sort names.txt | uniq -c"
      },
      {
        "command": "wc",
        "purpose": "Count lines, words or bytes",
        "example": "wc -l notes.txt"
      },
      {
        "command": "nl",
        "purpose": "Number lines",
        "example": "nl -ba notes.txt"
      },
      {
        "command": "tr",
        "purpose": "Translate or delete characters",
        "example": "tr \"[:lower:]\" \"[:upper:]\" < notes.txt"
      },
      {
        "command": "tee",
        "purpose": "Copy input to both standard output and a file",
        "example": "wc -l notes.txt | tee count.txt"
      },
      {
        "command": "xargs",
        "purpose": "Build command arguments from standard input",
        "example": "find . -type f -name \"*.txt\" -print0 | xargs -0 -r wc -l"
      },
      {
        "command": "diff",
        "purpose": "Compare text files line by line",
        "example": "diff -u old.txt new.txt"
      },
      {
        "command": "cmp",
        "purpose": "Compare files byte by byte",
        "example": "cmp old.txt new.txt"
      },
      {
        "command": "comm",
        "purpose": "Compare two sorted lists in columns",
        "example": "comm -12 first.sorted second.sorted"
      },
      {
        "command": "patch",
        "purpose": "Apply a text patch",
        "example": "patch --dry-run < change.patch"
      },
      {
        "command": "strings",
        "purpose": "Find printable sequences in a binary file",
        "example": "strings sample.bin"
      },
      {
        "command": "od",
        "purpose": "Display bytes in a readable representation",
        "example": "od -Ax -tx1 notes.txt"
      },
      {
        "command": "xxd",
        "purpose": "Create a hex dump",
        "example": "xxd notes.txt"
      },
      {
        "command": "hexdump",
        "purpose": "Inspect bytes in hexadecimal and ASCII",
        "example": "hexdump -C notes.txt"
      },
      {
        "command": "iconv",
        "purpose": "Convert between character encodings",
        "example": "iconv -f ISO-8859-1 -t UTF-8 legacy.txt"
      },
      {
        "command": "fold",
        "purpose": "Wrap long lines at a fixed width",
        "example": "fold -w 72 notes.txt"
      },
      {
        "command": "fmt",
        "purpose": "Reflow paragraphs",
        "example": "fmt -w 72 notes.txt"
      },
      {
        "command": "column",
        "purpose": "Align delimited text into columns",
        "example": "column -t -s, data.csv"
      },
      {
        "command": "expand",
        "purpose": "Replace tabs with spaces",
        "example": "expand -t 4 notes.txt"
      },
      {
        "command": "unexpand",
        "purpose": "Convert eligible spaces to tabs",
        "example": "unexpand -t 4 notes.txt"
      },
      {
        "command": "split",
        "purpose": "Divide a large file into pieces",
        "example": "split -l 1000 data.txt chunk-"
      },
      {
        "command": "csplit",
        "purpose": "Split a file at matching lines",
        "example": "csplit report.txt \"/^Section/\" \"{*}\""
      },
      {
        "command": "rev",
        "purpose": "Reverse characters within each line",
        "example": "rev notes.txt"
      },
      {
        "command": "jq",
        "purpose": "Query and transform JSON",
        "example": "jq \".name\" config.json"
      },
      {
        "command": "zgrep",
        "purpose": "Search inside compressed input",
        "example": "zgrep -n ERROR app.log.gz"
      },
      {
        "command": "zcat",
        "purpose": "Print decompressed gzip data",
        "example": "zcat app.log.gz"
      }
    ]
  },
  {
    "title": "Bash builtins and shell operators",
    "environment": "Bash syntax unless stated otherwise",
    "entries": [
      {
        "command": "help",
        "purpose": "Read documentation for Bash builtins",
        "example": "help read"
      },
      {
        "command": "type",
        "purpose": "Show how Bash resolves a command name",
        "example": "type -a ls"
      },
      {
        "command": "command",
        "purpose": "Resolve a command or bypass a shell function",
        "example": "command -v python3"
      },
      {
        "command": "hash",
        "purpose": "Inspect or clear remembered executable paths",
        "example": "hash"
      },
      {
        "command": "alias",
        "purpose": "Define a shell shortcut",
        "example": "alias ll=\"ls -lah\""
      },
      {
        "command": "unalias",
        "purpose": "Remove a shell shortcut",
        "example": "unalias ll"
      },
      {
        "command": "export",
        "purpose": "Make a variable available to child processes",
        "example": "export APP_ENV=dev"
      },
      {
        "command": "unset",
        "purpose": "Remove a shell variable or function",
        "example": "unset APP_ENV"
      },
      {
        "command": "declare",
        "purpose": "Declare Bash variables, arrays and attributes",
        "example": "declare -a names=(Asha Ravi)"
      },
      {
        "command": "local",
        "purpose": "Declare a variable scoped to a function",
        "example": "demo() { local result=ok; printf \"%s\\n\" \"$result\"; }"
      },
      {
        "command": "readonly",
        "purpose": "Mark a variable read-only",
        "example": "readonly LIMIT=10"
      },
      {
        "command": "read",
        "purpose": "Read a line or fields into variables",
        "example": "IFS= read -r line < notes.txt"
      },
      {
        "command": "mapfile",
        "purpose": "Read lines into a Bash array",
        "example": "mapfile -t lines < notes.txt"
      },
      {
        "command": "printf",
        "purpose": "Print formatted values",
        "example": "printf \"%s is %d\\n\" Alisha 21"
      },
      {
        "command": "echo",
        "purpose": "Print text or expanded arguments",
        "example": "echo \"$HOME\""
      },
      {
        "command": "test",
        "purpose": "Evaluate a condition via exit status",
        "example": "test -f notes.txt && echo found"
      },
      {
        "command": "[ ]",
        "purpose": "Evaluate a test expression",
        "example": "[ -d practice ] && echo directory"
      },
      {
        "command": "[[ ]]",
        "purpose": "Evaluate a Bash conditional, including patterns",
        "example": "[[ $name == *.txt ]] && echo text"
      },
      {
        "command": "(( ))",
        "purpose": "Evaluate Bash arithmetic",
        "example": "(( count += 1 ))"
      },
      {
        "command": "let",
        "purpose": "Evaluate arithmetic expressions",
        "example": "let \"count += 1\""
      },
      {
        "command": "set",
        "purpose": "Inspect or change shell options",
        "example": "set -o"
      },
      {
        "command": "shopt",
        "purpose": "Inspect Bash-specific options",
        "example": "shopt nullglob"
      },
      {
        "command": "source",
        "purpose": "Run a file in the current shell",
        "example": "source ./settings.sh"
      },
      {
        "command": ". (dot)",
        "purpose": "Run shell commands in the current shell using POSIX syntax",
        "example": ". ./settings.sh"
      },
      {
        "command": "history",
        "purpose": "Display command history",
        "example": "history 10"
      },
      {
        "command": "fc",
        "purpose": "List or edit shell history entries",
        "example": "fc -l -5"
      },
      {
        "command": "pushd",
        "purpose": "Change directory while saving a directory stack entry",
        "example": "pushd /tmp"
      },
      {
        "command": "popd",
        "purpose": "Remove the top directory stack entry",
        "example": "popd"
      },
      {
        "command": "dirs",
        "purpose": "Print the directory stack",
        "example": "dirs -v"
      },
      {
        "command": "getopts",
        "purpose": "Parse short option arguments in a script",
        "example": "help getopts"
      },
      {
        "command": "shift",
        "purpose": "Drop the first positional argument",
        "example": "help shift"
      },
      {
        "command": "trap",
        "purpose": "Register shell action for a signal or exit",
        "example": "trap 'echo done' EXIT"
      },
      {
        "command": "set -o pipefail",
        "purpose": "Make pipeline failure visible when an earlier stage fails",
        "example": "set -o pipefail"
      },
      {
        "command": "|",
        "purpose": "Send output from one command to another",
        "example": "grep ERROR app.log | wc -l"
      },
      {
        "command": "> and >>",
        "purpose": "Redirect output by replacing or appending",
        "example": "printf \"%s\\n\" done >> run.log"
      },
      {
        "command": "<",
        "purpose": "Read standard input from a file",
        "example": "sort < names.txt"
      },
      {
        "command": "2> and 2>&1",
        "purpose": "Redirect standard error or duplicate an output descriptor",
        "example": "ls missing > output.txt 2>&1"
      },
      {
        "command": "&& and ||",
        "purpose": "Conditionally run a command based on exit status",
        "example": "test -f notes.txt && echo found"
      },
      {
        "command": "$?",
        "purpose": "Read the last foreground pipeline exit status",
        "example": "false; printf \"%s\\n\" \"$?\""
      },
      {
        "command": "$()",
        "purpose": "Capture a command’s standard output",
        "example": "location=$(pwd)"
      },
      {
        "command": "&",
        "purpose": "Run a command asynchronously",
        "example": "sleep 10 &"
      },
      {
        "command": "<<",
        "purpose": "Feed a here document to a command",
        "example": "cat <<'END'\nHello\nEND"
      },
      {
        "command": "for",
        "purpose": "Loop over values",
        "example": "for name in Asha Ravi; do printf \"%s\\n\" \"$name\"; done"
      },
      {
        "command": "while",
        "purpose": "Loop while a condition succeeds",
        "example": "while IFS= read -r line; do printf \"%s\\n\" \"$line\"; done < notes.txt"
      },
      {
        "command": "case",
        "purpose": "Choose a branch by shell pattern",
        "example": "case \"$name\" in *.txt) echo text ;; *) echo other ;; esac"
      },
      {
        "command": "exec",
        "purpose": "Replace the current shell with a process or alter file descriptors",
        "example": "help exec"
      },
      {
        "command": "exit",
        "purpose": "End the current shell with a status",
        "example": "help exit"
      },
      {
        "command": "return",
        "purpose": "Return from a function or sourced script",
        "example": "help return"
      },
      {
        "command": "break",
        "purpose": "Leave a loop",
        "example": "help break"
      },
      {
        "command": "continue",
        "purpose": "Advance to the next loop iteration",
        "example": "help continue"
      },
      {
        "command": "wait",
        "purpose": "Wait for a child job",
        "example": "sleep 1 & wait \"$!\""
      },
      {
        "command": "jobs",
        "purpose": "List jobs tracked by this shell",
        "example": "jobs -l"
      },
      {
        "command": "fg",
        "purpose": "Bring a job to the foreground",
        "example": "fg %1"
      },
      {
        "command": "bg",
        "purpose": "Resume a stopped job in the background",
        "example": "bg %1"
      },
      {
        "command": "disown",
        "purpose": "Remove a job from Bash job tracking",
        "example": "disown %1"
      },
      {
        "command": "umask",
        "purpose": "Inspect the default permission mask",
        "example": "umask -S"
      },
      {
        "command": "ulimit",
        "purpose": "Read or adjust shell resource limits",
        "example": "ulimit -a"
      },
      {
        "command": "true",
        "purpose": "Return exit status zero",
        "example": "true"
      },
      {
        "command": "false",
        "purpose": "Return exit status one",
        "example": "false"
      },
      {
        "command": ":",
        "purpose": "Run a no-op that succeeds",
        "example": "help :"
      }
    ]
  },
  {
    "title": "Users, permissions and identity",
    "environment": "Linux userland. Changes can require administrator privileges.",
    "entries": [
      {
        "command": "whoami",
        "purpose": "Print the effective username",
        "example": "whoami"
      },
      {
        "command": "id",
        "purpose": "Show user and group IDs",
        "example": "id"
      },
      {
        "command": "groups",
        "purpose": "List group memberships",
        "example": "groups"
      },
      {
        "command": "who",
        "purpose": "Show logged-in sessions",
        "example": "who"
      },
      {
        "command": "w",
        "purpose": "Show users and what they are doing",
        "example": "w"
      },
      {
        "command": "last",
        "purpose": "Read login history where available",
        "example": "last -n 5"
      },
      {
        "command": "getent",
        "purpose": "Query system name-service databases",
        "example": "getent passwd \"$USER\""
      },
      {
        "command": "chmod",
        "purpose": "Change permission bits",
        "example": "chmod u+x practice.sh"
      },
      {
        "command": "chown",
        "purpose": "Change file owner and optionally group",
        "example": "man chown"
      },
      {
        "command": "chgrp",
        "purpose": "Change a file’s group",
        "example": "man chgrp"
      },
      {
        "command": "getfacl",
        "purpose": "Read a file’s ACL",
        "example": "getfacl notes.txt"
      },
      {
        "command": "setfacl",
        "purpose": "Modify access control lists",
        "example": "man setfacl"
      },
      {
        "command": "lsattr",
        "purpose": "List filesystem attributes",
        "example": "lsattr notes.txt"
      },
      {
        "command": "chattr",
        "purpose": "Change supported filesystem attributes",
        "example": "man chattr"
      },
      {
        "command": "passwd",
        "purpose": "Change an account password or inspect its status",
        "example": "passwd -S"
      },
      {
        "command": "useradd",
        "purpose": "Create a local account",
        "example": "man useradd"
      },
      {
        "command": "usermod",
        "purpose": "Modify local account settings",
        "example": "man usermod"
      },
      {
        "command": "userdel",
        "purpose": "Remove a local account",
        "example": "man userdel"
      },
      {
        "command": "groupadd",
        "purpose": "Create a local group",
        "example": "man groupadd"
      },
      {
        "command": "groupmod",
        "purpose": "Modify a local group",
        "example": "man groupmod"
      },
      {
        "command": "groupdel",
        "purpose": "Remove a local group",
        "example": "man groupdel"
      },
      {
        "command": "sudo",
        "purpose": "Execute a command under a policy, often as root",
        "example": "man sudo"
      },
      {
        "command": "su",
        "purpose": "Start a shell as another user",
        "example": "man su"
      }
    ]
  },
  {
    "title": "Processes, services and diagnostics",
    "environment": "Typical Linux tools. systemctl and journalctl require systemd.",
    "entries": [
      {
        "command": "ps",
        "purpose": "Display a process snapshot",
        "example": "ps -ef"
      },
      {
        "command": "pstree",
        "purpose": "Show process ancestry",
        "example": "pstree -p"
      },
      {
        "command": "top",
        "purpose": "Monitor processes and usage interactively",
        "example": "top"
      },
      {
        "command": "htop",
        "purpose": "Monitor processes with an optional interactive tool",
        "example": "htop"
      },
      {
        "command": "pgrep",
        "purpose": "Find matching process IDs",
        "example": "pgrep -a bash"
      },
      {
        "command": "pidof",
        "purpose": "Find process IDs by executable name",
        "example": "pidof bash"
      },
      {
        "command": "kill",
        "purpose": "Send a process signal",
        "example": "kill -l"
      },
      {
        "command": "pkill",
        "purpose": "Send a signal to processes matching criteria",
        "example": "man pkill"
      },
      {
        "command": "killall",
        "purpose": "Signal processes by name on Linux",
        "example": "man killall"
      },
      {
        "command": "nice",
        "purpose": "Start a command with adjusted niceness",
        "example": "nice -n 5 sleep 1"
      },
      {
        "command": "renice",
        "purpose": "Change a running process’s niceness",
        "example": "man renice"
      },
      {
        "command": "nohup",
        "purpose": "Run a command with hangup ignored",
        "example": "man nohup"
      },
      {
        "command": "timeout",
        "purpose": "Limit how long an external command runs",
        "example": "timeout 2s sleep 5"
      },
      {
        "command": "time",
        "purpose": "Measure a command’s runtime",
        "example": "time sort names.txt"
      },
      {
        "command": "sleep",
        "purpose": "Pause execution for a duration",
        "example": "sleep 2"
      },
      {
        "command": "uptime",
        "purpose": "Show uptime and load averages",
        "example": "uptime"
      },
      {
        "command": "free",
        "purpose": "Show memory and swap totals",
        "example": "free -h"
      },
      {
        "command": "vmstat",
        "purpose": "Report memory, CPU and I/O activity",
        "example": "vmstat 1 5"
      },
      {
        "command": "iostat",
        "purpose": "Show CPU and block device I/O statistics",
        "example": "iostat -xz 1 3"
      },
      {
        "command": "mpstat",
        "purpose": "Report processor usage",
        "example": "mpstat -P ALL 1 3"
      },
      {
        "command": "sar",
        "purpose": "Read or collect system activity statistics",
        "example": "sar -u 1 3"
      },
      {
        "command": "lsof",
        "purpose": "List open files",
        "example": "lsof -p \"$$\""
      },
      {
        "command": "fuser",
        "purpose": "Identify processes using a file or mount",
        "example": "fuser /tmp"
      },
      {
        "command": "strace",
        "purpose": "Trace system calls of a process you launch",
        "example": "strace -e openat cat notes.txt"
      },
      {
        "command": "ltrace",
        "purpose": "Trace library calls of a program you launch",
        "example": "ltrace ls"
      },
      {
        "command": "systemctl",
        "purpose": "Inspect systemd units and manage their states",
        "example": "systemctl list-units --type=service"
      },
      {
        "command": "journalctl",
        "purpose": "Read the systemd journal",
        "example": "journalctl -b -n 30"
      },
      {
        "command": "service",
        "purpose": "Inspect or control an init service where supported",
        "example": "service --status-all"
      },
      {
        "command": "dmesg",
        "purpose": "Read kernel messages, subject to permissions",
        "example": "dmesg | tail -n 20"
      },
      {
        "command": "logger",
        "purpose": "Send a message to the system log",
        "example": "logger \"Practice message\""
      },
      {
        "command": "crontab",
        "purpose": "List or edit scheduled cron jobs",
        "example": "crontab -l"
      },
      {
        "command": "at",
        "purpose": "Schedule a one-time job",
        "example": "man at"
      },
      {
        "command": "atq",
        "purpose": "List queued one-time jobs",
        "example": "atq"
      },
      {
        "command": "atrm",
        "purpose": "Remove a queued one-time job",
        "example": "man atrm"
      },
      {
        "command": "watch",
        "purpose": "Repeat a command and display its output",
        "example": "watch -n 2 free -h"
      }
    ]
  },
  {
    "title": "Storage, mounts, archives and checksums",
    "environment": "Typical Linux tools. Many are optional packages.",
    "entries": [
      {
        "command": "df",
        "purpose": "Report capacity and usage by filesystem",
        "example": "df -h"
      },
      {
        "command": "du",
        "purpose": "Estimate file and directory space usage",
        "example": "du -sh ."
      },
      {
        "command": "lsblk",
        "purpose": "List block devices and their filesystems",
        "example": "lsblk -f"
      },
      {
        "command": "blkid",
        "purpose": "Read block-device identifiers",
        "example": "blkid"
      },
      {
        "command": "findmnt",
        "purpose": "Inspect mounted filesystems",
        "example": "findmnt /"
      },
      {
        "command": "mount",
        "purpose": "Inspect mounts or attach a filesystem",
        "example": "mount"
      },
      {
        "command": "umount",
        "purpose": "Detach a mounted filesystem",
        "example": "man umount"
      },
      {
        "command": "fdisk",
        "purpose": "Inspect or edit partition tables",
        "example": "fdisk -l"
      },
      {
        "command": "parted",
        "purpose": "Inspect or edit partitions",
        "example": "man parted"
      },
      {
        "command": "mkfs",
        "purpose": "Create a filesystem",
        "example": "man mkfs"
      },
      {
        "command": "fsck",
        "purpose": "Check filesystem consistency",
        "example": "man fsck"
      },
      {
        "command": "swapon",
        "purpose": "Inspect or enable swap",
        "example": "swapon --show"
      },
      {
        "command": "swapoff",
        "purpose": "Disable swap",
        "example": "man swapoff"
      },
      {
        "command": "tar",
        "purpose": "Create or inspect a tar archive",
        "example": "tar -tzf backup.tar.gz"
      },
      {
        "command": "gzip",
        "purpose": "Compress or test gzip data",
        "example": "gzip -t backup.gz"
      },
      {
        "command": "gunzip",
        "purpose": "Decompress gzip data",
        "example": "gunzip -c backup.gz"
      },
      {
        "command": "bzip2",
        "purpose": "Compress or test bzip2 data",
        "example": "bzip2 -t backup.bz2"
      },
      {
        "command": "xz",
        "purpose": "Compress or test xz data",
        "example": "xz -t backup.xz"
      },
      {
        "command": "zstd",
        "purpose": "Compress or test Zstandard data",
        "example": "zstd -t backup.zst"
      },
      {
        "command": "zip",
        "purpose": "Create a ZIP archive",
        "example": "zip notes.zip notes.txt"
      },
      {
        "command": "unzip",
        "purpose": "List or extract ZIP contents",
        "example": "unzip -l notes.zip"
      },
      {
        "command": "7z",
        "purpose": "List or manipulate archives using 7-Zip",
        "example": "7z l notes.7z"
      },
      {
        "command": "cpio",
        "purpose": "Read or write cpio archives",
        "example": "cpio -it < files.cpio"
      },
      {
        "command": "sha256sum",
        "purpose": "Compute or verify SHA-256 checksums",
        "example": "sha256sum notes.txt"
      },
      {
        "command": "sha512sum",
        "purpose": "Compute or verify SHA-512 checksums",
        "example": "sha512sum notes.txt"
      },
      {
        "command": "md5sum",
        "purpose": "Compute an MD5 checksum for legacy comparison",
        "example": "md5sum notes.txt"
      },
      {
        "command": "cksum",
        "purpose": "Calculate a checksum and byte count",
        "example": "cksum notes.txt"
      },
      {
        "command": "base64",
        "purpose": "Encode bytes as Base64 text",
        "example": "base64 notes.txt"
      }
    ]
  },
  {
    "title": "Network and remote client tools",
    "environment": "Linux networking tools. Examples inspect local state or use example domains.",
    "entries": [
      {
        "command": "ip",
        "purpose": "Inspect interfaces, addresses and routing",
        "example": "ip -brief address"
      },
      {
        "command": "ss",
        "purpose": "Inspect local sockets",
        "example": "ss -lnt"
      },
      {
        "command": "ping",
        "purpose": "Check whether a host responds to ICMP echo",
        "example": "ping -c 3 localhost"
      },
      {
        "command": "tracepath",
        "purpose": "Inspect a route and path MTU",
        "example": "tracepath example.com"
      },
      {
        "command": "traceroute",
        "purpose": "Display network hops to a destination",
        "example": "traceroute example.com"
      },
      {
        "command": "dig",
        "purpose": "Query DNS records",
        "example": "dig example.com A"
      },
      {
        "command": "host",
        "purpose": "Look up DNS records",
        "example": "host example.com"
      },
      {
        "command": "nslookup",
        "purpose": "Query DNS information",
        "example": "nslookup example.com"
      },
      {
        "command": "getent hosts",
        "purpose": "Resolve a name using system lookup configuration",
        "example": "getent hosts localhost"
      },
      {
        "command": "curl",
        "purpose": "Make a request using a supported protocol",
        "example": "curl -I https://example.com"
      },
      {
        "command": "wget",
        "purpose": "Retrieve files or check URL availability",
        "example": "wget --spider https://example.com"
      },
      {
        "command": "ssh",
        "purpose": "Use an authenticated remote shell",
        "example": "ssh -V"
      },
      {
        "command": "scp",
        "purpose": "Copy files using SSH",
        "example": "man scp"
      },
      {
        "command": "sftp",
        "purpose": "Use an SSH file transfer session",
        "example": "man sftp"
      },
      {
        "command": "ethtool",
        "purpose": "Inspect Ethernet device properties",
        "example": "man ethtool"
      },
      {
        "command": "nmcli",
        "purpose": "Inspect or manage NetworkManager connections",
        "example": "nmcli device status"
      },
      {
        "command": "resolvectl",
        "purpose": "Inspect systemd-resolved DNS state",
        "example": "resolvectl status"
      },
      {
        "command": "hostname",
        "purpose": "Read the system hostname",
        "example": "hostname"
      },
      {
        "command": "hostnamectl",
        "purpose": "Show systemd hostname and related metadata",
        "example": "hostnamectl status"
      },
      {
        "command": "iw",
        "purpose": "Inspect wireless interfaces where supported",
        "example": "iw dev"
      },
      {
        "command": "ifconfig",
        "purpose": "Read legacy interface configuration syntax",
        "example": "man ifconfig"
      },
      {
        "command": "netstat",
        "purpose": "Read legacy network statistics syntax",
        "example": "man netstat"
      }
    ]
  },
  {
    "title": "Packages and software by distribution",
    "environment": "Use the tools for your distribution. Installation and upgrades change your system.",
    "entries": [
      {
        "command": "apt",
        "purpose": "Debian/Ubuntu package interface",
        "example": "apt list --installed"
      },
      {
        "command": "apt-get",
        "purpose": "Debian/Ubuntu package operations",
        "example": "apt-get -s upgrade"
      },
      {
        "command": "apt-cache",
        "purpose": "Inspect Debian package metadata",
        "example": "apt-cache policy bash"
      },
      {
        "command": "dpkg",
        "purpose": "Inspect installed Debian packages",
        "example": "dpkg -L bash"
      },
      {
        "command": "dnf",
        "purpose": "Fedora/RHEL-family package management",
        "example": "dnf info bash"
      },
      {
        "command": "rpm",
        "purpose": "Inspect RPM packages",
        "example": "rpm -q bash"
      },
      {
        "command": "yum",
        "purpose": "Older RHEL-family package interface",
        "example": "yum info bash"
      },
      {
        "command": "pacman",
        "purpose": "Arch Linux package management",
        "example": "pacman -Qi bash"
      },
      {
        "command": "zypper",
        "purpose": "openSUSE package management",
        "example": "zypper info bash"
      },
      {
        "command": "apk",
        "purpose": "Alpine Linux package management",
        "example": "apk info -a busybox"
      },
      {
        "command": "snap",
        "purpose": "Manage Snap applications where installed",
        "example": "snap list"
      },
      {
        "command": "flatpak",
        "purpose": "Manage Flatpak apps and runtimes where installed",
        "example": "flatpak list"
      }
    ]
  },
  {
    "title": "System information, help and general tools",
    "environment": "Common tools plus optional Linux packages",
    "entries": [
      {
        "command": "man",
        "purpose": "Read a manual page",
        "example": "man 1 find"
      },
      {
        "command": "apropos",
        "purpose": "Search manual-page descriptions",
        "example": "apropos \"disk usage\""
      },
      {
        "command": "whatis",
        "purpose": "Read a manual page’s short description",
        "example": "whatis grep"
      },
      {
        "command": "info",
        "purpose": "Read GNU Info documentation",
        "example": "info coreutils"
      },
      {
        "command": "which",
        "purpose": "Locate an executable on PATH",
        "example": "which bash"
      },
      {
        "command": "whereis",
        "purpose": "Find binary, manual or source locations",
        "example": "whereis bash"
      },
      {
        "command": "env",
        "purpose": "Set an environment for one command or display it",
        "example": "env LANG=C sort names.txt"
      },
      {
        "command": "printenv",
        "purpose": "Print environment variables",
        "example": "printenv PATH"
      },
      {
        "command": "uname",
        "purpose": "Print kernel and architecture information",
        "example": "uname -a"
      },
      {
        "command": "arch",
        "purpose": "Print the machine architecture",
        "example": "arch"
      },
      {
        "command": "lscpu",
        "purpose": "Summarize CPU architecture and topology",
        "example": "lscpu"
      },
      {
        "command": "nproc",
        "purpose": "Count processors available to the process",
        "example": "nproc"
      },
      {
        "command": "lsusb",
        "purpose": "List USB devices",
        "example": "lsusb"
      },
      {
        "command": "lspci",
        "purpose": "List PCI devices",
        "example": "lspci"
      },
      {
        "command": "lsmod",
        "purpose": "List loaded kernel modules",
        "example": "lsmod"
      },
      {
        "command": "modinfo",
        "purpose": "Read kernel module metadata",
        "example": "man modinfo"
      },
      {
        "command": "modprobe",
        "purpose": "Inspect or request kernel module changes",
        "example": "modprobe -n loop"
      },
      {
        "command": "date",
        "purpose": "Display and format dates",
        "example": "date \"+%Y-%m-%d\""
      },
      {
        "command": "cal",
        "purpose": "Display a calendar where available",
        "example": "cal"
      },
      {
        "command": "timedatectl",
        "purpose": "Inspect systemd time settings",
        "example": "timedatectl status"
      },
      {
        "command": "locale",
        "purpose": "Display locale settings",
        "example": "locale"
      },
      {
        "command": "localectl",
        "purpose": "Read systemd locale and keyboard settings",
        "example": "localectl status"
      },
      {
        "command": "seq",
        "purpose": "Print a sequence of numbers",
        "example": "seq 1 5"
      },
      {
        "command": "yes",
        "purpose": "Produce repeated lines",
        "example": "yes ready | head -n 3"
      },
      {
        "command": "shuf",
        "purpose": "Shuffle lines or sample input",
        "example": "shuf -n 2 names.txt"
      },
      {
        "command": "expr",
        "purpose": "Evaluate an expression",
        "example": "expr 7 + 3"
      },
      {
        "command": "bc",
        "purpose": "Run an arbitrary-precision calculator",
        "example": "printf \"scale=2; 10/3\\n\" | bc"
      },
      {
        "command": "clear",
        "purpose": "Clear the terminal view",
        "example": "clear"
      },
      {
        "command": "tty",
        "purpose": "Print the terminal device name",
        "example": "tty"
      },
      {
        "command": "stty",
        "purpose": "Inspect terminal line settings",
        "example": "stty -a"
      },
      {
        "command": "script",
        "purpose": "Record a terminal session to a file",
        "example": "script practice-session.txt"
      },
      {
        "command": "reset",
        "purpose": "Reinitialize a misconfigured terminal",
        "example": "man reset"
      },
      {
        "command": "nano",
        "purpose": "Open a file in Nano",
        "example": "nano notes.txt"
      },
      {
        "command": "vi",
        "purpose": "Open a file in a vi-compatible editor",
        "example": "vi notes.txt"
      },
      {
        "command": "vim",
        "purpose": "Open a file in Vim",
        "example": "vim notes.txt"
      },
      {
        "command": "tmux",
        "purpose": "Manage terminal multiplexer sessions",
        "example": "tmux list-sessions"
      },
      {
        "command": "screen",
        "purpose": "Manage terminal multiplexer sessions",
        "example": "screen -ls"
      },
      {
        "command": "make",
        "purpose": "Run build rules or preview their commands",
        "example": "make -n"
      },
      {
        "command": "gcc",
        "purpose": "Compile C or report compiler information",
        "example": "gcc --version"
      },
      {
        "command": "python3",
        "purpose": "Run Python 3",
        "example": "python3 --version"
      },
      {
        "command": "ldd",
        "purpose": "Inspect dynamic dependencies of a trusted binary",
        "example": "ldd /bin/ls"
      },
      {
        "command": "readelf",
        "purpose": "Inspect ELF binary metadata",
        "example": "readelf -h /bin/ls"
      },
      {
        "command": "objdump",
        "purpose": "Inspect executable or object-file metadata",
        "example": "objdump -f /bin/ls"
      }
    ]
  }
]
