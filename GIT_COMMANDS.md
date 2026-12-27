Git Commands Cheat Sheet
1. Git Configuration (पहली बार सेटअप)
Command	काम
git --version	Git version देखना
git config --list	Configuration देखना
"git config --global user.name ""Niraj Kumar"""	Username सेट करना
"git config --global user.email ""email@gmail.com"""	Email सेट करना
git config --global --edit	Configuration edit करना
2. Repository Commands
Command	काम
git init	नया Git repository बनाना
git clone URL	Repository download करना
git status	Files की स्थिति देखना
git rev-parse --show-toplevel	Repository का root path देखना
git remote -v	Remote repository देखना
3. Git Add और Commit
Command	काम
git add filename	एक file stage करना
git add .	सभी changes stage करना
git add -A	सभी changes stage करना
"git commit -m ""message"""	Commit करना
"git commit -am ""message"""	Tracked files को add और commit करना
git commit --amend	Last commit में बदलाव करना
git diff	Working directory के changes देखना
git diff --staged	Staged changes देखना
4. Git Log और History
Command	काम
git log	Commit history देखना
git log --oneline	Short history देखना
git log --graph	Branch history graph देखना
git show	Last commit की details देखना
git show commit_id	Particular commit देखना
git blame filename	किसने कौन-सी line बदली देखना
5. Branch Commands
Command	काम
git branch	सभी local branches देखना
git branch dev	नई branch बनाना
git checkout dev	Branch बदलना
git switch dev	Branch बदलना
git checkout -b dev	नई branch बनाकर switch करना
git switch -c dev	नई branch बनाना और switch करना
git branch -d dev	Branch delete करना
git branch -M main	Branch का नाम बदलना
6. Merge और Rebase
Command	काम
git merge dev	Dev branch merge करना
git merge --abort	Merge cancel करना
git rebase main	Current branch को main के ऊपर rebase करना
git rebase --abort	Rebase cancel करना
git cherry-pick commit_id	Particular commit apply करना
7. GitHub Push और Pull
Command	काम
git remote add origin URL	GitHub remote जोड़ना
git remote -v	Remote URL देखना
git push -u origin main	पहली बार push करना
git push	Changes GitHub पर भेजना
git pull	Latest changes लाना और merge करना
git fetch	Remote changes download करना
git pull --rebase	Changes rebase करके लाना
8. Undo और Restore Commands
Command	काम
git restore filename	Uncommitted changes हटाना
git restore --staged filename	File को staging से हटाना
git reset --soft HEAD~1	Last commit हटाना, changes staged रखना
git reset --mixed HEAD~1	Last commit हटाना, changes unstaged रखना
git reset --hard HEAD~1	Last commit और उसके changes हटाना
git revert commit_id	पुराने commit को reverse करना
git clean -n	Untracked files हटाने से पहले देखना
git clean -f	Untracked files हटाना
सावधान
 git reset --hard और git clean -f से आपका काम स्थायी रूप से हट सकता है।
9. Stash Commands
Command	काम
git stash	Changes temporarily save करना
git stash list	Stash list देखना
git stash pop	Stash changes वापस लाना
git stash apply	Stash apply करना
git stash drop	Stash delete करना
10. Tags Commands
Command	काम
git tag	Tags देखना
git tag v1.0	नया tag बनाना
"git tag -a v1.0 -m ""Release 1.0"""	Annotated tag बनाना
git push origin v1.0	Tag push करना
git push origin --tags	सभी tags push करना
git tag -d v1.0	Local tag delete करना
