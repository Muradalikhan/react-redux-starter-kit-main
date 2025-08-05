// Errors
import NotFound from "./errors/404";

// Auth
import Login from "./auth/login";
import ForgotPassword from "./auth/forgot-password";
import SetNewPassword from "./auth/set-new-password";
import ResetPasswordSuccess from "./auth/reset-password-success";

// Splash
import Splash from "./splash";

// USER PANEL ONLY
import * as USERPANEL from "./USER-PANEL";

// CONSTANT
import Settings from "./settings";
import HelpCenter from "./help-center";

export {
  // Errors
  NotFound,

  // Auth
  Login,
  ForgotPassword,
  SetNewPassword,
  ResetPasswordSuccess,

  // Splash
  Splash,

  // USER PANEL ONLY
  USERPANEL,

  // CONSTANT
  Settings,
  HelpCenter
};
