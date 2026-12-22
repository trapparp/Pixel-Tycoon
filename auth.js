(() => {
  'use strict';

  const API_URL =
    'https://script.google.com/macros/s/AKfycbwc8lI_DZObLNFXmJLraZzeZhwGWXwtUoL-E37WUnzi8Kwkdcs6dOPtiE5WT2cOfu76/exec';

  const TOKEN_KEY = 'pixelTycoonToken';
  const USER_KEY = 'pixelTycoonUsername';

  let onAuthenticated = null;
  let currentMode = 'login';

  async function api(action, values = {}) {
    let response;

    try {
      response = await fetch(API_URL, {
        method: 'POST',
        mode: 'cors',
        headers: {
          'Content-Type': 'text/plain;charset=utf-8'
        },
        body: JSON.stringify({
          action,
          ...values
        })
      });
    } catch (error) {
      throw new Error(
        'Could not connect to the Pixel Tycoon server. Check your internet connection.'
      );
    }

    if (!response.ok) {
      throw new Error(`Server error (${response.status}).`);
    }

    const result = await response.json();

    if (!result.ok) {
      throw new Error(result.message || 'Something went wrong.');
    }

    return result;
  }

  function render({ onAuthenticated: callback }) {
    onAuthenticated = callback;
    currentMode = 'login';
    showForm();
  }

  function showForm() {
    const app = document.getElementById('app');
    if (!app) return;

    const isSignup = currentMode === 'signup';

    app.innerHTML = `
      <div class="pt-auth-wrapper">
        <div class="pt-auth-card">

          <div class="pt-auth-logo">PIXEL TYCOON</div>

          <p class="pt-auth-subtitle">
            ${isSignup
              ? 'Create your account and start building.'
              : 'Welcome back. Log in to continue.'}
          </p>

          <div class="pt-auth-tabs">
            <button
              class="${!isSignup ? 'active' : ''}"
              data-auth-tab="login"
            >Log in</button>

            <button
              class="${isSignup ? 'active' : ''}"
              data-auth-tab="signup"
            >Sign up</button>
          </div>

          <form id="pt-auth-form">

            ${isSignup ? `
              <label>Email</label>
              <input
                id="pt-email"
                type="email"
                placeholder="Enter your email"
                required
              >
            ` : ''}

            ${isSignup ? `
              <label>Username</label>
              <input
                id="pt-username"
                type="text"
                placeholder="Choose a username"
                required
              >
            ` : `
              <label>Username</label>
              <input
                id="pt-username"
                type="text"
                placeholder="Enter your username"
                required
              >
            `}

            <label>Password</label>
            <input
              id="pt-password"
              type="password"
              placeholder="Enter your password"
              required
              minlength="6"
            >

            <button
              type="submit"
              class="pt-auth-submit"
              id="pt-submit"
            >
              ${isSignup ? 'Create account' : 'Log in'}
            </button>

          </form>

          ${!isSignup ? `
            <button class="pt-auth-recovery" id="pt-recovery">
              Forgot your password?
            </button>
          ` : ''}

          <p class="pt-auth-message" id="pt-message"></p>

        </div>
      </div>
    `;

    app.querySelectorAll('[data-auth-tab]').forEach(button => {
      button.addEventListener('click', () => {
        currentMode = button.dataset.authTab;
        showForm();
      });
    });

    document
      .getElementById('pt-auth-form')
      .addEventListener('submit', handleSubmit);

    const recovery = document.getElementById('pt-recovery');

    if (recovery) {
      recovery.addEventListener('click', handleRecovery);
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const isSignup = currentMode === 'signup';

    const username = document
      .getElementById('pt-username')
      .value.trim();

    const password = document
      .getElementById('pt-password')
      .value;

    const email = isSignup
      ? document.getElementById('pt-email').value.trim()
      : '';

    const button = document.getElementById('pt-submit');
    const message = document.getElementById('pt-message');

    button.disabled = true;
    button.textContent = 'Please wait...';
    message.textContent = '';

    try {
      const result = await api(
        isSignup ? 'create_account' : 'login',
        isSignup
          ? { email, username, password }
          : { username, password }
      );

      const authenticatedUsername = result.username || username;

      if (result.token) {
        localStorage.setItem(TOKEN_KEY, result.token);
      }

      localStorage.setItem(USER_KEY, authenticatedUsername);

      if (typeof onAuthenticated === 'function') {
        onAuthenticated(authenticatedUsername, result);
      }

    } catch (error) {
      message.textContent = error.message;
      button.disabled = false;
      button.textContent = isSignup
        ? 'Create account'
        : 'Log in';
    }
  }

  async function handleRecovery() {
    const email = prompt('Enter the email address linked to your account:');

    if (!email) return;

    const message = document.getElementById('pt-message');
    const button = document.getElementById('pt-recovery');

    button.disabled = true;

    try {
      const result = await api('recover', { email: email.trim() });
      message.textContent = result.message || 'Recovery request sent.';
    } catch (error) {
      message.textContent = error.message;
    } finally {
      button.disabled = false;
    }
  }

  function clearSession() {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  }

  window.PixelTycoonAuth = {
    render,
    clearSession
  };

})();