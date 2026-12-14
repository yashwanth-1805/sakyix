import AuthShell from './AuthShell'

const content = {
  terms: {
    title: 'Terms and Conditions',
    points: [
      'You must provide accurate details when you register and keep your account secure.',
      'Be respectful. Harassment, spam, impersonation and sharing others\' private information are not allowed.',
      'Mentors and students are responsible for what they share. SAKYIX does not guarantee admissions, jobs or outcomes.',
      'We may suspend accounts that break these rules or that cannot be verified.',
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    points: [
      'We collect the details you give us (name, contact details, college, course, photo) to run your SAKYIX account.',
      'Verification documents are used only to confirm your student status.',
      'You control who can see and message you in Settings. You can ask us to delete your account and data.',
      'We follow India\'s Digital Personal Data Protection Act, 2023. Users under 18 need a parent or guardian\'s consent.',
    ],
  },
}

export default function LegalPage({ kind }: { kind: keyof typeof content }) {
  const page = content[kind]
  return <AuthShell title={page.title} subtitle="Draft for development. Have a lawyer review and finalise this text before launch." wide>
    <ul className="list-disc space-y-3 pl-5 text-sm leading-relaxed text-muted">{page.points.map(p => <li key={p}>{p}</li>)}</ul>
  </AuthShell>
}
