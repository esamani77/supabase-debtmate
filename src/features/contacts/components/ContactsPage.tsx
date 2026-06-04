"use client";

import { useState } from "react";
import ContactsList from "./ContactsList";
import ContactDetail from "./ContactDetail";
import AddTransaction from "./AddTransaction";

type ContactsView =
  | { kind: "list" }
  | { kind: "detail"; contactId: string; contactName: string; relationshipId: string; currency: string }
  | { kind: "add-tx"; contactId: string; contactName: string; currency: string };

export default function ContactsPage() {
  const [view, setView] = useState<ContactsView>({ kind: "list" });

  if (view.kind === "detail") {
    return (
      <ContactDetail
        contactId={view.contactId}
        contactName={view.contactName}
        currency={view.currency}
        onBack={() => setView({ kind: "list" })}
        onAddTransaction={() =>
          setView({
            kind: "add-tx",
            contactId: view.contactId,
            contactName: view.contactName,
            currency: view.currency,
          })
        }
      />
    );
  }

  if (view.kind === "add-tx") {
    return (
      <AddTransaction
        contactId={view.contactId}
        contactName={view.contactName}
        currency={view.currency}
        onBack={() =>
          setView({
            kind: "detail",
            contactId: view.contactId,
            contactName: view.contactName,
            relationshipId: "",
            currency: view.currency,
          })
        }
        onAdded={() =>
          setView({
            kind: "detail",
            contactId: view.contactId,
            contactName: view.contactName,
            relationshipId: "",
            currency: view.currency,
          })
        }
      />
    );
  }

  return (
    <ContactsList
      onOpen={(contactId, contactName, relationshipId, currency) =>
        setView({ kind: "detail", contactId, contactName, relationshipId, currency })
      }
    />
  );
}
