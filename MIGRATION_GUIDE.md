# Next.js 12 to Next.js 15 Migration Guide

This document outlines the migration from Next.js 12 to Next.js 15 with TypeScript support.

## Major Changes

### 1. Package Updates

- **Next.js**: Updated from `12.0.0` to `^15.0.0`
- **React**: Updated from `17.0.2` to `^18.2.0`
- **TypeScript**: Added `^5.3.3` and related type definitions
- **Dependencies**: Updated all major dependencies to latest compatible versions

### 2. App Router Migration

- Migrated from Pages Router (`pages/` directory) to App Router (`app/` directory)
- Created new file structure:
  - `app/layout.tsx` - Root layout (replaces `_app.js` and `_document.js`)
  - `app/page.tsx` - Home page (replaces `pages/index.js`)
  - `app/loading.tsx` - Loading component
  - `app/error.tsx` - Error boundary component

### 3. TypeScript Integration

- Added `tsconfig.json` with Next.js 15 optimized settings
- Created `types/global.d.ts` for global type definitions
- Converted all JavaScript files to TypeScript (`.js` → `.tsx`)
- Added proper type definitions for components and functions

### 4. Configuration Updates

- **Next.js Config**: Updated to `next.config.ts` with TypeScript support
- **ESLint**: Added TypeScript-specific rules and configurations
- **Path Mapping**: Enhanced with TypeScript-friendly aliases

## File Structure Changes

### Before (Next.js 12)

```
pages/
├── _app.js
├── _document.js
├── index.js
└── globals.scss
lib/
└── redux.js
```

### After (Next.js 15)

```
app/
├── layout.tsx
├── page.tsx
├── loading.tsx
├── error.tsx
└── globals.scss
lib/
└── redux/
    └── provider.tsx
types/
└── global.d.ts
```

## Key Features Added

### 1. TypeScript Support

- Full TypeScript integration with strict mode
- Type definitions for all major components
- Enhanced IDE support and better error catching

### 2. App Router Benefits

- Server Components by default
- Improved performance with streaming
- Better SEO with metadata API
- Simplified routing structure

### 3. Enhanced Development Experience

- Better error boundaries
- Loading states
- Improved debugging with TypeScript
- Modern React patterns (React 18)

## Migration Steps Completed

1. ✅ Updated `package.json` with latest dependencies
2. ✅ Created TypeScript configuration (`tsconfig.json`)
3. ✅ Migrated to App Router structure
4. ✅ Converted components to TypeScript
5. ✅ Added ESLint TypeScript configuration
6. ✅ Created global type definitions
7. ✅ Updated Next.js configuration
8. ✅ Added middleware support

## Next Steps

### 1. Install Dependencies

```bash
npm install
# or
yarn install
```

### 2. Run Type Check

```bash
npm run type-check
# or
yarn type-check
```

### 3. Start Development Server

```bash
npm run dev
# or
yarn dev
```

### 4. Migrate Remaining Components

- Convert remaining JavaScript files in `src/` to TypeScript
- Add proper type definitions for Redux store, actions, and reducers
- Update component props with TypeScript interfaces

### 5. Testing

- Test all existing functionality
- Verify Redux integration works correctly
- Check that all routes are working
- Validate TypeScript compilation

## Breaking Changes to Address

1. **React 18**: Some components may need updates for React 18 patterns
2. **Redux**: Ensure Redux integration works with App Router
3. **Styling**: Verify SCSS imports work correctly in App Router
4. **API Routes**: Update any API routes to work with App Router

## Notes

- The old `pages/` directory can be removed once migration is complete
- Some components may need additional TypeScript definitions
- Consider using React Server Components where appropriate
- Update any custom webpack configurations if needed

## Troubleshooting

### Common Issues

1. **TypeScript Errors**: Run `npm run type-check` to identify issues
2. **Import Errors**: Update import paths to use new aliases
3. **Redux Issues**: Ensure Redux provider is properly configured
4. **Styling Issues**: Check that SCSS files are properly imported

### Support

For issues related to:

- Next.js 15: Check [Next.js documentation](https://nextjs.org/docs)
- TypeScript: Check [TypeScript documentation](https://www.typescriptlang.org/docs)
- App Router: Check [App Router guide](https://nextjs.org/docs/app)
