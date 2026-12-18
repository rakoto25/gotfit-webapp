import { BadgeHelp, CheckCircle2 } from "lucide-react";

const steps = [
  "Cliquez sur « Activer Stripe » : vous serez redirigé vers le formulaire sécurisé Stripe.",
  "Renseignez votre identité, votre activité et l’IBAN du compte qui recevra vos reversements.",
  "Validez le formulaire Stripe, puis revenez automatiquement sur votre profil GotFit.",
  "Cliquez sur « Vérifier le statut ». Le statut « Activé » confirme que les reversements sont prêts.",
];

export default function StripeConnectGuide() {
  return (
    <details className="group mt-4 rounded-2xl border border-slate-200 bg-slate-50 p-4">
      <summary className="flex cursor-pointer list-none items-center gap-2 text-sm font-black text-slate-800">
        <BadgeHelp aria-hidden="true" size={19} className="text-orange-600" />
        Comment activer Stripe Connect ?
        <span className="ml-auto text-lg leading-none text-orange-600 transition group-open:rotate-45">
          +
        </span>
      </summary>

      <div className="mt-4 border-t border-slate-200 pt-4">
        <p className="text-xs font-bold leading-5 text-slate-500">
          Préparez une pièce d’identité et votre IBAN. Stripe collecte directement ces informations :
          GotFit ne conserve pas vos coordonnées bancaires.
        </p>

        <ol className="mt-4 grid gap-3">
          {steps.map((step, index) => (
            <li key={step} className="flex gap-3 text-sm font-semibold leading-5 text-slate-600">
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-orange-100 text-xs font-black text-orange-700">
                {index + 1}
              </span>
              {step}
            </li>
          ))}
        </ol>

        <p className="mt-4 flex gap-2 rounded-xl bg-emerald-50 p-3 text-xs font-bold leading-5 text-emerald-800">
          <CheckCircle2 aria-hidden="true" size={17} className="mt-0.5 shrink-0" />
          Une fois activé, votre part est débloquée après la validation de chaque séance par le client.
        </p>
      </div>
    </details>
  );
}
