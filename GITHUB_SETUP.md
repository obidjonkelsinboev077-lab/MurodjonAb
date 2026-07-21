# 🚀 Complete GitHub Setup & Deployment Guide

This guide walks you through setting up your Father's Legacy website on GitHub and deploying it for free using GitHub Pages.

## 📋 Prerequisites

- GitHub account (free at [github.com](https://github.com))
- Git installed on your computer ([git-scm.com](https://git-scm.com))
- Node.js 18+ installed
- The website files from this project

## 🔧 Step 1: Initial Setup

### Create a GitHub Account (if you don't have one)
1. Go to [github.com](https://github.com)
2. Click "Sign up"
3. Follow the steps to create your account
4. Verify your email address

### Install Git
1. Download from [git-scm.com](https://git-scm.com/download)
2. Install with default settings
3. Verify installation:
   ```bash
   git --version
   ```

## 📂 Step 2: Create GitHub Repository

### Method A: Using GitHub Website (Recommended for Beginners)

1. **Login to GitHub** and go to [github.com/new](https://github.com/new)

2. **Fill in repository details:**
   - **Repository name**: `father-tribute` (or any name you prefer)
   - **Description**: "A premium tribute website dedicated to my father"
   - **Visibility**: Public (required for free GitHub Pages)
   - **Initialize repository**: Leave unchecked

3. **Click "Create repository"**

4. **Copy the repository URL** (you'll need it soon)
   - It should look like: `https://github.com/YOUR_USERNAME/father-tribute.git`

### Method B: Using Command Line (For Experienced Users)

```bash
# Initialize local git repository
git init

# Add remote repository
git remote add origin https://github.com/YOUR_USERNAME/father-tribute.git

# Set default branch to main
git branch -M main
```

## 📤 Step 3: Upload Files to GitHub

### Option A: Command Line (Recommended)

1. **Open terminal/command prompt** in your project directory

2. **Configure Git** (first time only):
   ```bash
   git config --global user.name "Your Name"
   git config --global user.email "your.email@example.com"
   ```

3. **Initialize and push repository:**
   ```bash
   # Initialize git
   git init
   
   # Add all files
   git add .
   
   # Create initial commit
   git commit -m "Initial commit: Father's Legacy website"
   
   # Set branch to main
   git branch -M main
   
   # Add remote repository
   git remote add origin https://github.com/YOUR_USERNAME/father-tribute.git
   
   # Push to GitHub
   git push -u origin main
   ```

   When prompted for credentials:
   - **Username**: Your GitHub username
   - **Password**: Your GitHub personal access token (see "Creating Access Token" below)

### Creating a Personal Access Token

If you don't have a token:

1. Go to GitHub Settings → Developer settings → Personal access tokens → Tokens (classic)
2. Click "Generate new token (classic)"
3. Select scopes: `repo` and `workflow`
4. Click "Generate token"
5. **Copy the token** (you won't see it again!)
6. Use this token as your password when pushing

### Option B: GitHub Desktop (Graphical)

1. Download [GitHub Desktop](https://desktop.github.com)
2. Sign in with your GitHub account
3. Click "File" → "Add Local Repository"
4. Select your project folder
5. Publish repository to GitHub
6. Follow the prompts

## ✅ Step 4: Enable GitHub Pages

### Automatic Setup (If Using Deploy Workflow)

The `.github/workflows/deploy.yml` file handles this automatically. Just:

1. **Wait for the workflow to complete**
   - Go to your repository
   - Click "Actions" tab
   - Wait for "Deploy to GitHub Pages" workflow to finish

2. **Enable GitHub Pages** (if not automatic):
   - Go to repository Settings → Pages
   - Source: Select "GitHub Actions"
   - Save

### Manual Setup

If workflows don't work:

1. **Go to repository Settings** (click "Settings" tab)
2. **Scroll to "Pages"** on the left sidebar
3. **Source**: Select "Deploy from a branch"
4. **Branch**: Select `gh-pages`
5. **Folder**: Select `/ (root)`
6. **Click "Save"**

Your site will be available at: `https://YOUR_USERNAME.github.io/father-tribute`

## 🔄 Step 5: Automated Deployment

### GitHub Actions Workflow

The `.github/workflows/deploy.yml` file automatically:
1. Builds the site when you push to `main`
2. Exports static files
3. Deploys to GitHub Pages
4. No additional setup needed!

### Monitor Deployment

1. Go to your repository
2. Click "Actions" tab
3. Click the latest workflow run
4. Wait for all checks to pass (green checkmarks)
5. Your site is live!

### Troubleshooting Deployment

**Workflow not running?**
- Ensure you pushed to `main` or `master` branch
- Check GitHub Actions is enabled (Settings → Actions)

**Site shows 404?**
- Verify `basePath` in `next.config.js` matches your repo name
- Clear browser cache
- Wait 5 minutes for deployment to complete

**Blank page?**
- Check workflow logs (Actions tab)
- Verify build completed successfully
- Try hard refresh (Ctrl+Shift+R or Cmd+Shift+R)

## 🖥️ Step 6: Update Content

### Making Changes Locally

1. **Edit files** in your project folder
2. **Test locally**:
   ```bash
   npm run dev
   # Open http://localhost:3000
   ```
3. **Commit changes**:
   ```bash
   git add .
   git commit -m "Update father's story content"
   git push
   ```
4. **GitHub Pages automatically updates** within 2-5 minutes

### Personalize Content

Edit `components/FatherTribute.jsx` to customize:

```jsx
// Change hero title
<h1>Your Custom Heading Here</h1>

// Update timeline (Journey section)
{ year: '2000', title: 'Your Event', desc: 'Description' }

// Modify values section
{ title: 'Your Value', desc: 'Description' }

// Write personal letter
<p>Your heartfelt message...</p>
```

## 📸 Adding Photos

### Upload Photos to GitHub

1. **Create a folder** in your project:
   ```bash
   mkdir -p public/images/family
   ```

2. **Add photos** to `public/images/family/`

3. **Reference in code**:
   ```jsx
   <Image src="/images/family/photo1.jpg" alt="Description" />
   ```

4. **Commit and push**:
   ```bash
   git add public/images/
   git commit -m "Add family photos"
   git push
   ```

## 🎵 Adding Background Music

1. **Add audio file** to `public/audio/`
   - Optimize to MP3 format (use [Online-Convert.com](https://audio.online-convert.com))
   - Keep file size under 5MB

2. **Reference in component**:
   ```jsx
   <audio id="bg-music" src="/audio/background.mp3" loop />
   ```

3. **Commit and push**

## 🔒 Privacy & Security

### Make Repository Private (if desired)

1. Go to Settings → General
2. Scroll to "Danger zone"
3. Click "Change visibility"
4. Select "Private"
5. Confirm

**Note**: Private repos require paid GitHub Pages, or use alternative deployment (Vercel, Netlify)

### Remove Sensitive Information

Before pushing, ensure you:
- ❌ Don't include `.env` files with secrets
- ❌ Don't include personal contact information
- ✅ Use `.gitignore` to exclude files (already configured)

## 📊 Monitor Site Performance

### Check Site Stats

1. Go to repository → Insights
2. Click "Traffic"
3. View visits and referring sites

### Monitor GitHub Pages Build

1. Go to Actions tab
2. See all deployment history
3. Click on any run to see detailed logs

## 🌐 Custom Domain (Optional)

If you want `yourfatherstribute.com` instead of `github.io`:

1. **Buy a domain** (Namecheap, GoDaddy, etc.)

2. **Configure DNS**:
   - Go to your domain provider's DNS settings
   - Add CNAME record pointing to: `YOUR_USERNAME.github.io`

3. **Configure GitHub Pages**:
   - Go to Settings → Pages
   - Add your domain under "Custom domain"
   - Enable "Enforce HTTPS"

4. **Wait 24-48 hours** for DNS propagation

## 🤝 Share with Family

Once deployed, share the link:
- **Full URL**: `https://YOUR_USERNAME.github.io/father-tribute`
- **Or custom domain**: `https://yourfatherstribute.com`

### Share Options
- 📧 Email family members
- 📱 Post on social media
- 💬 Share in family group chats
- 🔗 Add to social media profiles

## 🆘 Troubleshooting

### Problem: "Permission denied (publickey)"

**Solution**: 
```bash
# Generate SSH key (if not already done)
ssh-keygen -t ed25519 -C "your.email@example.com"

# Add SSH key to GitHub
# Go to Settings → SSH and GPG keys → New SSH key
# Paste public key contents
```

### Problem: Repository shows empty

**Solution**:
```bash
# Verify remote is set
git remote -v

# Should show: 
# origin  https://github.com/YOUR_USERNAME/father-tribute.git (fetch)
# origin  https://github.com/YOUR_USERNAME/father-tribute.git (push)
```

### Problem: Changes not reflecting on site

**Solution**:
1. Check Actions tab for failed workflows
2. Hard refresh browser (Ctrl+Shift+R)
3. Wait 5 minutes for deployment
4. Check GitHub Pages is enabled

### Problem: 404 Not Found error

**Solution**:
1. Verify repo is public
2. Check GitHub Pages is enabled
3. Verify `basePath` in `next.config.js`
4. Clear browser cache

## 📚 Additional Resources

- [GitHub Docs](https://docs.github.com)
- [GitHub Pages Tutorial](https://docs.github.com/en/pages/getting-started-with-github-pages)
- [Git Cheatsheet](https://github.github.com/training-kit/downloads/github-git-cheat-sheet.pdf)
- [Next.js Deployment](https://nextjs.org/docs/deployment)

## 🎓 Git Commands Reference

```bash
# Check git status
git status

# View commit history
git log

# Create new branch
git checkout -b feature/new-feature

# Switch branches
git checkout main

# Merge branches
git merge feature/new-feature

# Undo last commit (keep changes)
git reset --soft HEAD~1

# Discard all changes
git reset --hard HEAD

# View differences
git diff

# Stash changes temporarily
git stash

# Apply stashed changes
git stash pop
```

## 🎉 You're Done!

Your Father's Legacy website is now live on GitHub Pages! 

**Next Steps**:
1. Customize content with your father's story
2. Add family photos
3. Share with family members
4. Enjoy the beautiful tribute

---

**Questions?** Check the main [README.md](README.md) or visit [GitHub Docs](https://docs.github.com)

**Made with ❤️**
