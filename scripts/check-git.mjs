import { execSync } from 'child_process'

try {
  // Show current branch
  const branch = execSync('git branch --show-current', { encoding: 'utf8' }).trim()
  console.log('Current branch:', branch)
  
  // Show recent commits
  const log = execSync('git log --oneline -20', { encoding: 'utf8' })
  console.log('\nRecent commits:')
  console.log(log)
  
  // Check if main branch exists and show its last commit
  try {
    const mainLog = execSync('git log main --oneline -5', { encoding: 'utf8' })
    console.log('\nMain branch commits:')
    console.log(mainLog)
  } catch {
    console.log('\nNo local main branch found')
  }
  
  // Show changed files vs main
  try {
    const diff = execSync('git diff main --name-only', { encoding: 'utf8' })
    console.log('\nFiles changed vs main:')
    console.log(diff)
  } catch {
    console.log('\nCould not diff against main')
  }
} catch (e) {
  console.error('Error:', e.message)
}
