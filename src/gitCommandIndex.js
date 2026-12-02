// Indexed from the local installation's git help -a output.
export const gitCommandIndex = [
  {
    "title": "Main Porcelain Commands",
    "entries": [
      {
        "command": "git add",
        "purpose": "Add file contents to the index",
        "example": "git help add"
      },
      {
        "command": "git am",
        "purpose": "Apply a series of patches from a mailbox",
        "example": "git help am"
      },
      {
        "command": "git archive",
        "purpose": "Create an archive of files from a named tree",
        "example": "git help archive"
      },
      {
        "command": "git backfill",
        "purpose": "Download missing objects in a partial clone",
        "example": "git help backfill"
      },
      {
        "command": "git bisect",
        "purpose": "Use binary search to find the commit that introduced a bug",
        "example": "git help bisect"
      },
      {
        "command": "git branch",
        "purpose": "List, create, or delete branches",
        "example": "git help branch"
      },
      {
        "command": "git bundle",
        "purpose": "Move objects and refs by archive",
        "example": "git help bundle"
      },
      {
        "command": "git checkout",
        "purpose": "Switch branches or restore working tree files",
        "example": "git help checkout"
      },
      {
        "command": "git cherry-pick",
        "purpose": "Apply the changes introduced by some existing commits",
        "example": "git help cherry-pick"
      },
      {
        "command": "git citool",
        "purpose": "Graphical alternative to git-commit",
        "example": "git help citool"
      },
      {
        "command": "git clean",
        "purpose": "Remove untracked files from the working tree",
        "example": "git help clean"
      },
      {
        "command": "git clone",
        "purpose": "Clone a repository into a new directory",
        "example": "git help clone"
      },
      {
        "command": "git commit",
        "purpose": "Record changes to the repository",
        "example": "git help commit"
      },
      {
        "command": "git describe",
        "purpose": "Give an object a human readable name based on an available ref",
        "example": "git help describe"
      },
      {
        "command": "git diff",
        "purpose": "Show changes between commits, commit and working tree, etc",
        "example": "git help diff"
      },
      {
        "command": "git fetch",
        "purpose": "Download objects and refs from another repository",
        "example": "git help fetch"
      },
      {
        "command": "git format-patch",
        "purpose": "Prepare patches for e-mail submission",
        "example": "git help format-patch"
      },
      {
        "command": "git gc",
        "purpose": "Cleanup unnecessary files and optimize the local repository",
        "example": "git help gc"
      },
      {
        "command": "gitk",
        "purpose": "The Git repository browser",
        "example": "gitk --help"
      },
      {
        "command": "git grep",
        "purpose": "Print lines matching a pattern",
        "example": "git help grep"
      },
      {
        "command": "git gui",
        "purpose": "A portable graphical interface to Git",
        "example": "git help gui"
      },
      {
        "command": "git history",
        "purpose": "EXPERIMENTAL: Rewrite history",
        "example": "git help history"
      },
      {
        "command": "git init",
        "purpose": "Create an empty Git repository or reinitialize an existing one",
        "example": "git help init"
      },
      {
        "command": "git log",
        "purpose": "Show commit logs",
        "example": "git help log"
      },
      {
        "command": "git maintenance",
        "purpose": "Run tasks to optimize Git repository data",
        "example": "git help maintenance"
      },
      {
        "command": "git merge",
        "purpose": "Join two or more development histories together",
        "example": "git help merge"
      },
      {
        "command": "git mv",
        "purpose": "Move or rename a file, a directory, or a symlink",
        "example": "git help mv"
      },
      {
        "command": "git notes",
        "purpose": "Add or inspect object notes",
        "example": "git help notes"
      },
      {
        "command": "git pull",
        "purpose": "Fetch from and integrate with another repository or a local branch",
        "example": "git help pull"
      },
      {
        "command": "git push",
        "purpose": "Update remote refs along with associated objects",
        "example": "git help push"
      },
      {
        "command": "git range-diff",
        "purpose": "Compare two commit ranges (e.g. two versions of a branch)",
        "example": "git help range-diff"
      },
      {
        "command": "git rebase",
        "purpose": "Reapply commits on top of another base tip",
        "example": "git help rebase"
      },
      {
        "command": "git reset",
        "purpose": "Set `HEAD` or the index to a known state",
        "example": "git help reset"
      },
      {
        "command": "git restore",
        "purpose": "Restore working tree files",
        "example": "git help restore"
      },
      {
        "command": "git revert",
        "purpose": "Revert some existing commits",
        "example": "git help revert"
      },
      {
        "command": "git rm",
        "purpose": "Remove files from the working tree and from the index",
        "example": "git help rm"
      },
      {
        "command": "scalar",
        "purpose": "A tool for managing large Git repositories",
        "example": "scalar --help"
      },
      {
        "command": "git shortlog",
        "purpose": "Summarize `git log` output",
        "example": "git help shortlog"
      },
      {
        "command": "git show",
        "purpose": "Show various types of objects",
        "example": "git help show"
      },
      {
        "command": "git sparse-checkout",
        "purpose": "Reduce your working tree to a subset of tracked files",
        "example": "git help sparse-checkout"
      },
      {
        "command": "git stash",
        "purpose": "Stash the changes in a dirty working directory away",
        "example": "git help stash"
      },
      {
        "command": "git status",
        "purpose": "Show the working tree status",
        "example": "git help status"
      },
      {
        "command": "git submodule",
        "purpose": "Initialize, update or inspect submodules",
        "example": "git help submodule"
      },
      {
        "command": "git survey",
        "purpose": "EXPERIMENTAL: Measure various repository dimensions of scale",
        "example": "git help survey"
      },
      {
        "command": "git switch",
        "purpose": "Switch branches",
        "example": "git help switch"
      },
      {
        "command": "git tag",
        "purpose": "Create, list, delete or verify tags",
        "example": "git help tag"
      },
      {
        "command": "git worktree",
        "purpose": "Manage multiple working trees",
        "example": "git help worktree"
      }
    ]
  },
  {
    "title": "Ancillary Commands / Manipulators",
    "entries": [
      {
        "command": "git config",
        "purpose": "Get and set repository or global options",
        "example": "git help config"
      },
      {
        "command": "git fast-export",
        "purpose": "Git data exporter",
        "example": "git help fast-export"
      },
      {
        "command": "git fast-import",
        "purpose": "Backend for fast Git data importers",
        "example": "git help fast-import"
      },
      {
        "command": "git filter-branch",
        "purpose": "Rewrite branches",
        "example": "git help filter-branch"
      },
      {
        "command": "git mergetool",
        "purpose": "Run merge conflict resolution tools to resolve merge conflicts",
        "example": "git help mergetool"
      },
      {
        "command": "git pack-refs",
        "purpose": "Pack heads and tags for efficient repository access",
        "example": "git help pack-refs"
      },
      {
        "command": "git prune",
        "purpose": "Prune all unreachable objects from the object database",
        "example": "git help prune"
      },
      {
        "command": "git reflog",
        "purpose": "Manage reflog information",
        "example": "git help reflog"
      },
      {
        "command": "git refs",
        "purpose": "Low-level access to refs",
        "example": "git help refs"
      },
      {
        "command": "git remote",
        "purpose": "Manage set of tracked repositories",
        "example": "git help remote"
      },
      {
        "command": "git repack",
        "purpose": "Pack unpacked objects in a repository",
        "example": "git help repack"
      },
      {
        "command": "git replace",
        "purpose": "Create, list, delete refs to replace objects",
        "example": "git help replace"
      }
    ]
  },
  {
    "title": "Ancillary Commands / Interrogators",
    "entries": [
      {
        "command": "git annotate",
        "purpose": "Annotate file lines with commit information",
        "example": "git help annotate"
      },
      {
        "command": "git blame",
        "purpose": "Show what revision and author last modified each line of a file",
        "example": "git help blame"
      },
      {
        "command": "git bugreport",
        "purpose": "Collect information for user to file a bug report",
        "example": "git help bugreport"
      },
      {
        "command": "git count-objects",
        "purpose": "Count unpacked number of objects and their disk consumption",
        "example": "git help count-objects"
      },
      {
        "command": "git diagnose",
        "purpose": "Generate a zip archive of diagnostic information",
        "example": "git help diagnose"
      },
      {
        "command": "git difftool",
        "purpose": "Show changes using common diff tools",
        "example": "git help difftool"
      },
      {
        "command": "git fsck",
        "purpose": "Verifies the connectivity and validity of the objects in the database",
        "example": "git help fsck"
      },
      {
        "command": "git gitweb",
        "purpose": "Git web interface (web frontend to Git repositories)",
        "example": "git help gitweb"
      },
      {
        "command": "git help",
        "purpose": "Display help information about Git",
        "example": "git help help"
      },
      {
        "command": "git instaweb",
        "purpose": "Instantly browse your working repository in gitweb",
        "example": "git help instaweb"
      },
      {
        "command": "git merge-tree",
        "purpose": "Perform merge without touching index or working tree",
        "example": "git help merge-tree"
      },
      {
        "command": "git rerere",
        "purpose": "Reuse recorded resolution of conflicted merges",
        "example": "git help rerere"
      },
      {
        "command": "git show-branch",
        "purpose": "Show branches and their commits",
        "example": "git help show-branch"
      },
      {
        "command": "git verify-commit",
        "purpose": "Check the GPG signature of commits",
        "example": "git help verify-commit"
      },
      {
        "command": "git verify-tag",
        "purpose": "Check the GPG signature of tags",
        "example": "git help verify-tag"
      },
      {
        "command": "git version",
        "purpose": "Display version information about Git",
        "example": "git help version"
      },
      {
        "command": "git whatchanged",
        "purpose": "Show logs with differences each commit introduces",
        "example": "git help whatchanged"
      }
    ]
  },
  {
    "title": "Interacting with Others",
    "entries": [
      {
        "command": "git archimport",
        "purpose": "Import a GNU Arch repository into Git",
        "example": "git help archimport"
      },
      {
        "command": "git cvsexportcommit",
        "purpose": "Export a single commit to a CVS checkout",
        "example": "git help cvsexportcommit"
      },
      {
        "command": "git cvsimport",
        "purpose": "Salvage your data out of another SCM people love to hate",
        "example": "git help cvsimport"
      },
      {
        "command": "git cvsserver",
        "purpose": "A CVS server emulator for Git",
        "example": "git help cvsserver"
      },
      {
        "command": "git imap-send",
        "purpose": "Send a collection of patches from stdin to an IMAP folder",
        "example": "git help imap-send"
      },
      {
        "command": "git p4",
        "purpose": "Import from and submit to Perforce repositories",
        "example": "git help p4"
      },
      {
        "command": "git quiltimport",
        "purpose": "Applies a quilt patchset onto the current branch",
        "example": "git help quiltimport"
      },
      {
        "command": "git request-pull",
        "purpose": "Generates a summary of pending changes",
        "example": "git help request-pull"
      },
      {
        "command": "git send-email",
        "purpose": "Send a collection of patches as emails",
        "example": "git help send-email"
      },
      {
        "command": "git svn",
        "purpose": "Bidirectional operation between a Subversion repository and Git",
        "example": "git help svn"
      }
    ]
  },
  {
    "title": "Low-level Commands / Manipulators",
    "entries": [
      {
        "command": "git apply",
        "purpose": "Apply a patch to files and/or to the index",
        "example": "git help apply"
      },
      {
        "command": "git checkout-index",
        "purpose": "Copy files from the index to the working tree",
        "example": "git help checkout-index"
      },
      {
        "command": "git commit-graph",
        "purpose": "Write and verify Git commit-graph files",
        "example": "git help commit-graph"
      },
      {
        "command": "git commit-tree",
        "purpose": "Create a new commit object",
        "example": "git help commit-tree"
      },
      {
        "command": "git hash-object",
        "purpose": "Compute object ID and optionally create an object from a file",
        "example": "git help hash-object"
      },
      {
        "command": "git index-pack",
        "purpose": "Build pack index file for an existing packed archive",
        "example": "git help index-pack"
      },
      {
        "command": "git merge-file",
        "purpose": "Run a three-way file merge",
        "example": "git help merge-file"
      },
      {
        "command": "git merge-index",
        "purpose": "Run a merge for files needing merging",
        "example": "git help merge-index"
      },
      {
        "command": "git mktag",
        "purpose": "Creates a tag object with extra validation",
        "example": "git help mktag"
      },
      {
        "command": "git mktree",
        "purpose": "Build a tree-object from ls-tree formatted text",
        "example": "git help mktree"
      },
      {
        "command": "git multi-pack-index",
        "purpose": "Write and verify multi-pack-indexes",
        "example": "git help multi-pack-index"
      },
      {
        "command": "git pack-objects",
        "purpose": "Create a packed archive of objects",
        "example": "git help pack-objects"
      },
      {
        "command": "git prune-packed",
        "purpose": "Remove extra objects that are already in pack files",
        "example": "git help prune-packed"
      },
      {
        "command": "git read-tree",
        "purpose": "Reads tree information into the index",
        "example": "git help read-tree"
      },
      {
        "command": "git replay",
        "purpose": "EXPERIMENTAL: Replay commits on a new base, works with bare repos too",
        "example": "git help replay"
      },
      {
        "command": "git symbolic-ref",
        "purpose": "Read, modify and delete symbolic refs",
        "example": "git help symbolic-ref"
      },
      {
        "command": "git unpack-objects",
        "purpose": "Unpack objects from a packed archive",
        "example": "git help unpack-objects"
      },
      {
        "command": "git update-index",
        "purpose": "Register file contents in the working tree to the index",
        "example": "git help update-index"
      },
      {
        "command": "git update-ref",
        "purpose": "Update the object name stored in a ref safely",
        "example": "git help update-ref"
      },
      {
        "command": "git write-tree",
        "purpose": "Create a tree object from the current index",
        "example": "git help write-tree"
      }
    ]
  },
  {
    "title": "Low-level Commands / Interrogators",
    "entries": [
      {
        "command": "git cat-file",
        "purpose": "Provide contents or details of repository objects",
        "example": "git help cat-file"
      },
      {
        "command": "git cherry",
        "purpose": "Find commits yet to be applied to upstream",
        "example": "git help cherry"
      },
      {
        "command": "git diff-files",
        "purpose": "Compares files in the working tree and the index",
        "example": "git help diff-files"
      },
      {
        "command": "git diff-index",
        "purpose": "Compare a tree to the working tree or index",
        "example": "git help diff-index"
      },
      {
        "command": "git diff-pairs",
        "purpose": "Compare the content and mode of provided blob pairs",
        "example": "git help diff-pairs"
      },
      {
        "command": "git diff-tree",
        "purpose": "Compares the content and mode of blobs found via two tree objects",
        "example": "git help diff-tree"
      },
      {
        "command": "git for-each-ref",
        "purpose": "Output information on each ref",
        "example": "git help for-each-ref"
      },
      {
        "command": "git for-each-repo",
        "purpose": "Run a Git command on a list of repositories",
        "example": "git help for-each-repo"
      },
      {
        "command": "git format-rev",
        "purpose": "EXPERIMENTAL: Pretty format revisions on demand",
        "example": "git help format-rev"
      },
      {
        "command": "git get-tar-commit-id",
        "purpose": "Extract commit ID from an archive created using git-archive",
        "example": "git help get-tar-commit-id"
      },
      {
        "command": "git last-modified",
        "purpose": "EXPERIMENTAL: Show when files were last modified",
        "example": "git help last-modified"
      },
      {
        "command": "git ls-files",
        "purpose": "Show information about files in the index and the working tree",
        "example": "git help ls-files"
      },
      {
        "command": "git ls-remote",
        "purpose": "List references in a remote repository",
        "example": "git help ls-remote"
      },
      {
        "command": "git ls-tree",
        "purpose": "List the contents of a tree object",
        "example": "git help ls-tree"
      },
      {
        "command": "git merge-base",
        "purpose": "Find as good common ancestors as possible for a merge",
        "example": "git help merge-base"
      },
      {
        "command": "git name-rev",
        "purpose": "Find symbolic names for given revs",
        "example": "git help name-rev"
      },
      {
        "command": "git pack-redundant",
        "purpose": "Find redundant pack files",
        "example": "git help pack-redundant"
      },
      {
        "command": "git repo",
        "purpose": "Retrieve information about the repository",
        "example": "git help repo"
      },
      {
        "command": "git rev-list",
        "purpose": "Lists commit objects in reverse chronological order",
        "example": "git help rev-list"
      },
      {
        "command": "git rev-parse",
        "purpose": "Pick out and massage parameters",
        "example": "git help rev-parse"
      },
      {
        "command": "git show-index",
        "purpose": "Show packed archive index",
        "example": "git help show-index"
      },
      {
        "command": "git show-ref",
        "purpose": "List references in a local repository",
        "example": "git help show-ref"
      },
      {
        "command": "git unpack-file",
        "purpose": "Creates a temporary file with a blob's contents",
        "example": "git help unpack-file"
      },
      {
        "command": "git var",
        "purpose": "Show a Git logical variable",
        "example": "git help var"
      },
      {
        "command": "git verify-pack",
        "purpose": "Validate packed Git archive files",
        "example": "git help verify-pack"
      }
    ]
  },
  {
    "title": "Low-level Commands / Syncing Repositories",
    "entries": [
      {
        "command": "git daemon",
        "purpose": "A really simple server for Git repositories",
        "example": "git help daemon"
      },
      {
        "command": "git fetch-pack",
        "purpose": "Receive missing objects from another repository",
        "example": "git help fetch-pack"
      },
      {
        "command": "git http-backend",
        "purpose": "Server side implementation of Git over HTTP",
        "example": "git help http-backend"
      },
      {
        "command": "git send-pack",
        "purpose": "Push objects over Git protocol to another repository",
        "example": "git help send-pack"
      },
      {
        "command": "git update-server-info",
        "purpose": "Update auxiliary info file to help dumb servers",
        "example": "git help update-server-info"
      }
    ]
  },
  {
    "title": "Low-level Commands / Internal Helpers",
    "entries": [
      {
        "command": "git check-attr",
        "purpose": "Display gitattributes information",
        "example": "git help check-attr"
      },
      {
        "command": "git check-ignore",
        "purpose": "Debug gitignore / exclude files",
        "example": "git help check-ignore"
      },
      {
        "command": "git check-mailmap",
        "purpose": "Show canonical names and email addresses of contacts",
        "example": "git help check-mailmap"
      },
      {
        "command": "git check-ref-format",
        "purpose": "Ensures that a reference name is well formed",
        "example": "git help check-ref-format"
      },
      {
        "command": "git column",
        "purpose": "Display data in columns",
        "example": "git help column"
      },
      {
        "command": "git credential",
        "purpose": "Retrieve and store user credentials",
        "example": "git help credential"
      },
      {
        "command": "git credential-cache",
        "purpose": "Helper to temporarily store passwords in memory",
        "example": "git help credential-cache"
      },
      {
        "command": "git credential-store",
        "purpose": "Helper to store credentials on disk",
        "example": "git help credential-store"
      },
      {
        "command": "git fmt-merge-msg",
        "purpose": "Produce a merge commit message",
        "example": "git help fmt-merge-msg"
      },
      {
        "command": "git hook",
        "purpose": "Run Git hooks",
        "example": "git help hook"
      },
      {
        "command": "git interpret-trailers",
        "purpose": "Add or parse structured information in commit messages",
        "example": "git help interpret-trailers"
      },
      {
        "command": "git mailinfo",
        "purpose": "Extracts patch and authorship from a single e-mail message",
        "example": "git help mailinfo"
      },
      {
        "command": "git mailsplit",
        "purpose": "Simple UNIX mbox splitter program",
        "example": "git help mailsplit"
      },
      {
        "command": "git merge-one-file",
        "purpose": "The standard helper program to use with git-merge-index",
        "example": "git help merge-one-file"
      },
      {
        "command": "git patch-id",
        "purpose": "Compute unique IDs for patches",
        "example": "git help patch-id"
      },
      {
        "command": "git sh-i18n",
        "purpose": "Git's i18n setup code for shell scripts",
        "example": "git help sh-i18n"
      },
      {
        "command": "git sh-setup",
        "purpose": "Common Git shell script setup code",
        "example": "git help sh-setup"
      },
      {
        "command": "git stripspace",
        "purpose": "Remove unnecessary whitespace",
        "example": "git help stripspace"
      },
      {
        "command": "git url-parse",
        "purpose": "Parse and extract git URL components",
        "example": "git help url-parse"
      }
    ]
  },
  {
    "title": "User-facing repository, command and file interfaces",
    "entries": [
      {
        "command": "git help attributes",
        "purpose": "Defining attributes per path",
        "example": "git help attributes"
      },
      {
        "command": "git help cli",
        "purpose": "Git command-line interface and conventions",
        "example": "git help cli"
      },
      {
        "command": "git help hooks",
        "purpose": "Hooks used by Git",
        "example": "git help hooks"
      },
      {
        "command": "git help ignore",
        "purpose": "Specifies intentionally untracked files to ignore",
        "example": "git help ignore"
      },
      {
        "command": "git help mailmap",
        "purpose": "Map author/committer names and/or E-Mail addresses",
        "example": "git help mailmap"
      },
      {
        "command": "git help modules",
        "purpose": "Defining submodule properties",
        "example": "git help modules"
      },
      {
        "command": "git help repository-layout",
        "purpose": "Git Repository Layout",
        "example": "git help repository-layout"
      },
      {
        "command": "git help revisions",
        "purpose": "Specifying revisions and ranges for Git",
        "example": "git help revisions"
      }
    ]
  },
  {
    "title": "Developer-facing file formats, protocols and other interfaces",
    "entries": [
      {
        "command": "git help format-bundle",
        "purpose": "The bundle file format",
        "example": "git help format-bundle"
      },
      {
        "command": "git help format-chunk",
        "purpose": "Chunk-based file formats",
        "example": "git help format-chunk"
      },
      {
        "command": "git help format-commit-graph",
        "purpose": "Git commit-graph format",
        "example": "git help format-commit-graph"
      },
      {
        "command": "git help format-index",
        "purpose": "Git index format",
        "example": "git help format-index"
      },
      {
        "command": "git help format-pack",
        "purpose": "Git pack format",
        "example": "git help format-pack"
      },
      {
        "command": "git help format-signature",
        "purpose": "Git cryptographic signature formats",
        "example": "git help format-signature"
      },
      {
        "command": "git help protocol-capabilities",
        "purpose": "Protocol v0 and v1 capabilities",
        "example": "git help protocol-capabilities"
      },
      {
        "command": "git help protocol-common",
        "purpose": "Things common to various protocols",
        "example": "git help protocol-common"
      },
      {
        "command": "git help protocol-http",
        "purpose": "Git HTTP-based protocols",
        "example": "git help protocol-http"
      },
      {
        "command": "git help protocol-pack",
        "purpose": "How packs are transferred over-the-wire",
        "example": "git help protocol-pack"
      },
      {
        "command": "git help protocol-v2",
        "purpose": "Git Wire Protocol, Version 2",
        "example": "git help protocol-v2"
      }
    ]
  },
  {
    "title": "External commands",
    "entries": [
      {
        "command": "git askpass",
        "purpose": "Listed by the local Git installation as an external helper",
        "example": "git help -a"
      },
      {
        "command": "git askyesno",
        "purpose": "Listed by the local Git installation as an external helper",
        "example": "git help -a"
      },
      {
        "command": "git credential-helper-selector",
        "purpose": "Listed by the local Git installation as an external helper",
        "example": "git help -a"
      },
      {
        "command": "git credential-manager",
        "purpose": "Listed by the local Git installation as an external helper",
        "example": "git help -a"
      },
      {
        "command": "git lfs",
        "purpose": "Listed by the local Git installation as an external helper",
        "example": "git help -a"
      },
      {
        "command": "git update-git-for-windows",
        "purpose": "Listed by the local Git installation as an external helper",
        "example": "git help -a"
      }
    ]
  }
]
