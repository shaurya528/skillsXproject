import { Request, Response, NextFunction } from 'express';
import { ApiError } from '../utils/apiError';
import { supabaseAnon, supabaseAdmin } from '../config/supabase';
import { env } from '../config/env';

export const register = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email, password, name } = req.body;

    const { data, error } = await supabaseAnon.auth.signUp({
      email,
      password,
      options: { data: { name } }, // your trigger reads this
    });

    if (error) {
      if (error.code === 'user_already_exists' || error.message.includes('already registered')) {
        throw ApiError.conflict('Email already taken');
      }
      throw ApiError.badRequest(error.message);
    }

    res.status(201).json({
      user: { id: data.user!.id, email: data.user!.email, name },
    });
  } catch (err) {
    next(err);
  }
};

export const login = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email, password } = req.body;

    const { data, error } = await supabaseAnon.auth.signInWithPassword({ email, password });

    if (error || !data.session) {
      throw ApiError.unauthorized('Invalid email or password');
    }

    res.status(200).json({
      accessToken: data.session.access_token,
      refreshToken: data.session.refresh_token,
      expiresIn: data.session.expires_in,
      user: {
        id: data.user.id,
        email: data.user.email,
        name: data.user.user_metadata?.name ?? '',
      },
    });
  } catch (err) {
    next(err);
  }
};
export const refreshToken = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { data, error } = await supabaseAnon.auth.refreshSession({
      refresh_token: req.body.refreshToken,
    });

    if (error || !data.session) {
      throw ApiError.unauthorized('Invalid or expired refresh token');
    }

    res.status(200).json({
      accessToken: data.session.access_token,
      refreshToken: data.session.refresh_token,
      expiresIn: data.session.expires_in,
    });
  } catch (err) {
    next(err);
  }
};

export const logout = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { error } = await supabaseAdmin.auth.admin.signOut(req.token!, 'local');
    if (error) throw ApiError.badRequest(error.message);

    res.status(204).send();
  } catch (err) {
    next(err);
  }
};

export const requestPasswordReset = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { error } = await supabaseAnon.auth.resetPasswordForEmail(req.body.email, {
      redirectTo: `${env.corsOrigin}/reset-password`,
    });

    if (error) console.error('Password reset error:', error.message);

    res.status(202).send();
  } catch (err) {
    next(err);
  }
};
// A reset email gives the person a short "recovery" session. Only such a session
// may set a new password, never one that comes from a normal login.
const RECOVERY_METHODS = ['recovery', 'otp'];

// Which methods created this token? (the token was already verified by Supabase before we read it)
const getAuthMethods = (token: string): string[] => {
  try {
    const payload = JSON.parse(Buffer.from(token.split('.')[1], 'base64url').toString());
    return Array.isArray(payload.amr) ? payload.amr.map((a: { method: string }) => a.method) : [];
  } catch {
    return [];
  }
};

export const resetPassword = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { recoveryToken, password } = req.body;

    // 1) Is the token real and not expired, and whose is it?
    const { data, error } = await supabaseAnon.auth.getUser(recoveryToken);
    if (error || !data.user) {
      throw ApiError.unauthorized('This reset link is invalid or has expired');
    }

    // 2) Did it come from a reset email?
    const methods = getAuthMethods(recoveryToken);
    if (!methods.some((method) => RECOVERY_METHODS.includes(method))) {
      console.warn('Password reset refused: the token was created by', methods);
      throw ApiError.unauthorized('This reset link is invalid or has expired');
    }

    // 3) Set the new password
    const { error: updateError } = await supabaseAdmin.auth.admin.updateUserById(data.user.id, {
      password,
    });
    if (updateError) throw ApiError.badRequest(updateError.message);

    // 4) End every session of this person
    await supabaseAdmin.auth.admin.signOut(recoveryToken, 'global');

    res.status(204).send();
  } catch (err) {
    next(err);
  }
};
