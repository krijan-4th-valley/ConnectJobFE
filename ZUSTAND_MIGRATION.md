# Zustand Migration Documentation

## Overview

This project has been successfully migrated from React Context to Zustand for state management. Zustand provides a simpler, more performant, and easier-to-use alternative to React Context.

## What Was Migrated

### 1. UserContext → useUserStore

- **File**: `src/store/userStore.js`
- **State**: `guid`, `attributes`, `signedIn`, `isProcessing`
- **Actions**: `checkUser`, `getGuid`, `getAttributes`, `updateAttributes`, `insertAttributes`, `clearCandidateData`, etc.
- **Usage**: User authentication, profile data, and user-related operations

### 2. HeaderContext → useHeaderStore

- **File**: `src/store/headerStore.js`
- **State**: Modal visibility states (`visibleModalSignIn`, `visibleModalFPW`, `visibleModalSignUp`, `visibleModalResend`)
- **Actions**: Modal state setters and reset functions
- **Usage**: Header modal management

### 3. ProfileContext → useProfileStore

- **File**: `src/store/profileStore.js`
- **State**: Profile modal visibility (`visibleModal`, `visibleModalUploaded`)
- **Actions**: Modal state setters
- **Usage**: Profile-related modal management

### 4. OnboardingContext → useOnboardingStore

- **File**: `src/store/onboardingStore.js`
- **State**: `memberInfo`, `step`, `id`
- **Actions**: `setMemberInfo`, `setStep`, `setId`, `updateMemberInfo`, `resetOnboarding`
- **Usage**: Onboarding flow state management

### 5. FilePickerContext → useFilePickerStore

- **File**: `src/store/filePickerStore.js`
- **State**: `cvFiles`, `formData`, `status`
- **Actions**: File management, form data updates, status management
- **Usage**: File upload and form data handling

### 6. FieldInputContext → useFieldInputStore

- **File**: `src/store/fieldInputStore.js`
- **State**: `formik` instance
- **Actions**: `setFormik`, `resetFieldInput`
- **Usage**: Form field state management

## Store Structure

### Store Index

All stores are exported from `src/store/index.js` for easy importing:

```javascript
export { useUserStore } from "./userStore";
export { useHeaderStore } from "./headerStore";
export { useProfileStore } from "./profileStore";
export { useOnboardingStore } from "./onboardingStore";
export { useFilePickerStore } from "./filePickerStore";
export { useFieldInputStore } from "./fieldInputStore";
```

### Store Provider

A new `StoreProvider` component (`src/components/StoreProvider/index.js`) has been created to replace the `withAuth` HOC and provide Zustand stores with initial setup.

## Migration Benefits

1. **Simpler API**: No need for Context.Provider or useContext
2. **Better Performance**: Zustand only re-renders components when their specific state changes
3. **Easier Testing**: Stores can be tested independently
4. **TypeScript Support**: Better type inference and IntelliSense
5. **Reduced Bundle Size**: Smaller footprint compared to Context + useReducer
6. **DevTools Support**: Better debugging capabilities

## Usage Examples

### Before (Context)

```javascript
import UserContext from "~/context/UserContext";
import { useContext } from "react";

function Component() {
  const { signedIn, checkUser } = useContext(UserContext);
  // ...
}
```

### After (Zustand)

```javascript
import { useUserStore } from "~/store";

function Component() {
  const { signedIn, checkUser } = useUserStore();
  // ...
}
```

### Before (Context Provider)

```javascript
<UserContext.Provider value={contextValue}>
  <WrappedComponent {...props} />
</UserContext.Provider>
```

### After (Zustand)

```javascript
// No provider needed - stores are automatically available
<WrappedComponent {...props} />
```

## Components Updated

The following components have been migrated:

### Header Components

- `src/components/Header/index.js`
- `src/components/ModalSignIn/index.tsx`
- `src/components/ModalSignUp/index.js`
- `src/components/ModalForgotPassword/index.js`

### Profile Components

- `src/components/Profile/ModalAlterUploaded.js`
- `src/components/Profile/ModalAlterSaved.js`
- `src/components/Profile/FormMemberData.js`
- `src/components/Profile/FormUploadFile.js`
- `src/components/Profile/FormDownloadFile.js`

### Field Components

- `src/components/Fields/FieldInput.js`

### File Components

- `src/components/UploadFile/index.js`
- `src/components/ApplyConfirm/index.js`

### Onboarding Components

- `src/components/Onboarding/Step1.js`
- `src/components/Onboarding/Step2.js`
- `src/components/Onboarding/Step3.js`
- `src/components/Onboarding/Step3Divide.js`
- `src/components/Onboarding/Step4.js`

### Form Components

- `src/components/ConfirmEmail/FormConfirmEmail.js`
- `src/components/ResetPassword/FormResetPassword.js`
- `src/components/ResetPassword/FormChangePassword.js`

### Screen Components

- `src/screens/SignIn/index.js`
- `src/screens/SignUp/index.js`
- `src/screens/SignInSuccess/index.js`
- `src/screens/MyApplicationScreen/index.js`
- `src/screens/FairEventScreen/index.js`
- `src/screens/TopUnAuth/index.js`

## Breaking Changes

1. **Context Imports**: All `useContext` imports have been replaced with Zustand store imports
2. **Provider Wrapping**: Context providers have been removed from components
3. **State Access**: State is now accessed directly from stores instead of context values

## Testing

To test the migration:

1. **Install Dependencies**: Ensure Zustand is installed (`npm install zustand`)
2. **Run the App**: Start the development server (`npm run dev`)
3. **Verify Functionality**: Check that all modals, forms, and user state work correctly
4. **Check Console**: Ensure no errors related to missing context providers

## Future Improvements

1. **Persist State**: Consider using Zustand's persist middleware for critical state
2. **Middleware**: Add logging or analytics middleware for debugging
3. **Store Composition**: Break down large stores into smaller, focused stores if needed
4. **TypeScript**: Add proper TypeScript types for all stores

## Troubleshooting

### Common Issues

1. **Store Not Found**: Ensure the store is properly exported from `src/store/index.js`
2. **State Not Updating**: Check that the component is using the correct store selector
3. **Performance Issues**: Verify that components are only subscribing to the state they need

### Debugging

Use Zustand's built-in debugging capabilities:

```javascript
// In development, you can inspect store state
console.log(useUserStore.getState());
```

## Conclusion

The migration to Zustand has been completed successfully. The new state management system provides better performance, simpler API, and improved developer experience while maintaining all existing functionality.

