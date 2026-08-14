import { icon } from '../icons.js';

export function renderOnboarding() {
  return `
    <div class="onboard">
      <div class="screen-eyebrow">Before you start</div>
      <div class="onboard-title">A medication list a stranger can trust</div>
      <div class="onboard-lede">
        This card sits on your phone so a paramedic, carer or family member can read your medications and allergies
        without your passcode. Nothing leaves your device unless you choose to share it — there's no account, no
        server, no sign-up.
      </div>
      <div class="onboard-lede">Tone stays clinical and neutral. The emergency card is the product — Today and Add just exist to keep it accurate.</div>
      <div class="onboard-actions">
        <button type="button" class="btn-primary" data-action="start-fresh">${icon('plusCircle', { size: '16px' })} Set up my own card</button>
        <button type="button" class="btn-outline" data-action="start-demo">Explore first with example data</button>
      </div>
    </div>
  `;
}
