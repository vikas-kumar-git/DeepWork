# Contributing to DeepWork 🚀

## Development Guidelines

### Code Style

**JavaScript/React:**
- Use functional components with hooks
- Use camelCase for variables and functions
- Use PascalCase for components
- Add comments for complex logic

**CSS:**
- Use inline styles (CSS-in-JS) for now
- Follow mobile-first responsive design
- Use consistent spacing and sizing

**MongoDB:**
- Use descriptive collection and field names
- Use snake_case for field names
- Maintain data consistency with schemas

### Git Workflow

1. Create feature branch:
   ```bash
   git checkout -b feature/feature-name
   ```

2. Make changes and commit:
   ```bash
   git add .
   git commit -m "feat: add feature description"
   ```

3. Follow commit conventions:
   - `feat:` for new features
   - `fix:` for bug fixes
   - `docs:` for documentation
   - `refactor:` for code improvements
   - `test:` for tests

### File Structure Rules

**Frontend:**
- Components in `/src/components`
- Pages in `/src/pages`
- Hooks in `/src/hooks`
- Context in `/src/context`
- Services in `/src/services`

**Backend:**
- Models in `/models`
- Controllers in `/controllers`
- Routes in `/routes`
- Middleware in `/middleware`
- Utilities in `/utils`

## Feature Development

### Adding a New Feature

1. **Plan**: Sketch out data model changes
2. **Backend**: Create model, controller, route
3. **API**: Test with Postman/curl
4. **Frontend**: Create component/page
5. **Integration**: Connect API to UI
6. **Test**: Manual testing
7. **Commit**: Follow commit conventions

### Example: Adding "Break Sessions"

**Backend:**
1. Create `BreakSession` model
2. Add controller methods
3. Add routes (`/api/break/...`)
4. Update Analytics logic

**Frontend:**
1. Create `BreakTimer` component
2. Add page component
3. Add navigation link
4. Connect to API

## Testing Guidelines

### Manual Testing Checklist

- [ ] User signup works
- [ ] User login works
- [ ] Start session works
- [ ] Timer counts down
- [ ] End session works
- [ ] XP calculated correctly
- [ ] Level updated
- [ ] Dashboard displays stats
- [ ] Logout works

### Testing Edge Cases

- Empty form submissions
- Invalid email format
- Password too short
- Session end without start
- Very long sessions (120+ minutes)
- Network failures
- Token expiration

## Common Tasks

### Update Dependencies
```bash
npm outdated
npm update
npm install <package>@latest
```

### Database Migrations
Add migration files to `server/migrations/`:
```javascript
module.exports = {
  up: async (db) => {
    // Changes to make
  },
  down: async (db) => {
    // Rollback
  }
}
```

### Add New Badge
1. Update `xpCalculator.js` `checkBadges()` function
2. Add badge name to `Gamification` model
3. Test badge earning logic

### Add New Environment/Music

**Backend:**
1. Update `FocusSession` model enum
2. Add sound file if needed

**Frontend:**
1. Update `ModeSelector` component
2. Update `SoundControls` sliders

## Debugging

### Enable Debug Logging

**Backend:**
```javascript
// Add to server.js
if (process.env.DEBUG) {
  console.log('Debug mode enabled');
}
```

**Frontend:**
```javascript
// In browser console
localStorage.setItem('debug', 'true');
```

### Common Issues

**"Cannot find module"**
```bash
npm install
npm cache clean --force
```

**"Port already in use"**
```bash
lsof -i :5000  # Find process
kill -9 <PID>   # Kill process
```

**"MongoDB connection failed"**
```bash
# Check MongoDB is running
# Check connection string in .env
# Test connection: mongosh <connection-string>
```

## Performance Optimization

### Frontend
- Split components into smaller pieces
- Lazy load components with React.lazy()
- Minimize re-renders with React.memo()
- Optimize images

### Backend
- Add database indexes
- Implement caching (Redis)
- Use pagination for large queries
- Optimize middleware order

### Database
- Create indexes on frequently queried fields
- Archive old session data
- Optimize queries with aggregation

## Documentation

### Adding to README
1. Update relevant section
2. Keep it concise
3. Add examples where helpful
4. Update Table of Contents

### API Documentation
Update API.md when:
- Adding new endpoints
- Changing request/response format
- Updating authentication method

## Pull Request Template

```markdown
# Description
Brief description of what this PR does

# Type of Change
- [ ] New feature
- [ ] Bug fix
- [ ] Documentation update

# Tests Performed
- [ ] Manual testing
- [ ] Edge cases tested
- [ ] No breaking changes

# Checklist
- [ ] Code follows style guidelines
- [ ] Documentation updated
- [ ] No console errors/warnings
```

## Deployment Checklist

Before deploying to production:
- [ ] All tests pass
- [ ] No console errors
- [ ] Environment variables set
- [ ] Database backups done
- [ ] API rate limiting enabled
- [ ] Error logging configured
- [ ] Monitoring alerts set up
- [ ] Security audit completed

## Useful Resources

- MongoDB Compass (GUI for MongoDB)
- Postman (API testing)
- VS Code REST Client extension
- React DevTools browser extension
- MongoDB Studio 3T

## Getting Help

- Check existing issues on GitHub
- Review similar features in codebase
- Ask in project discussions
- Check documentation files

## Code Review Standards

### For Reviewers
- Check logic correctness
- Verify no security issues
- Ensure code style consistency
- Look for performance issues
- Verify database queries are optimized

### For Authors
- Explain what and why
- Keep PRs focused and small
- Respond to feedback promptly
- Link related issues

---

**Happy Contributing! 🚀**
