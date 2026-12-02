export const SITE = {
  name: 'The Beauty Edit',
  tagline: 'Beauty ideas worth keeping.',
  description: 'A premium editorial publication for nail inspiration and hair inspiration, with practical tutorials and beauty guides.',
  // Social profiles: fill in your real profile URLs here. Left empty on purpose —
  // do not invent profiles. Header/footer only show links that are configured.
  social: { pinterest: '', instagram: '' },
  // Newsletter: no provider is connected yet. Set providerName and action URL
  // when you connect Buttondown, Mailchimp or ConvertKit. The form must not
  // claim a subscription succeeded until a real provider confirms it.
  newsletter: { providerName: '', action: '' },
  contactEmail: 'hello@thebeautyedit.example',
};
export const AUTHORS: Record<string, { name: string; role: string; bio: string }> = {
  'maya-bennett': { name: 'Maya Bennett', role: 'Beauty Editor', bio: 'Maya edits The Beauty Edit and writes about nails and hair — what works in real life, what lasts, and what to ask for at the salon.' },
  'sofia-reyes': { name: 'Sofia Reyes', role: 'Beauty Writer', bio: 'Sofia covers nail trends, haircuts and styling guides, with a focus on practical, wearable ideas.' },
  'ella-hart': { name: 'Ella Hart', role: 'Contributing Writer', bio: 'Ella writes tutorials and care guides for nails and hair, testing routines on her own hair and nails first.' },
};
