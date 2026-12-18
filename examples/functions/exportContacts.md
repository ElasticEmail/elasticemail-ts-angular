# Export Contacts

*Required Access Level: Export*

This example exports your contacts to a CSV file and prints the link to download it.

> [!IMPORTANT]
> Run this on a server only: in [Angular SSR](https://angular.dev/guide/ssr) server code or a Node script, never in browser code. Anything in your browser bundle can be read by anyone who loads the page, and the browser can't read environment variables anyway. A browser app should call your own backend, which calls Elastic Email.

## Preparation

1. Install the SDK: `npm install @elasticemail/elasticemail-client-ts-angular`.
2. Create an API key with the **Export** access level in your [API settings](https://docs.elasticemail.com/docs/create-api-key) and put it in the `ELASTICEMAIL_API_KEY` environment variable.
3. Provide `HttpClient` and a `Configuration` that reads `process.env.ELASTICEMAIL_API_KEY`, as shown in [Configure the client](../README.md#configure-the-client).

Then create `exportContacts.ts` with the code below and replace the sample values (email addresses, names) with your own.

## Let's dig into the code

Import Angular's `inject`, `HttpErrorResponse` for API errors, RxJS `firstValueFrom` to turn the returned `Observable` into a `Promise`, and the SDK types:

```typescript
import { inject } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import {
  ContactExportCompressionFormat,
  ContactExportFileFormat,
  ContactsService,
} from '@elasticemail/elasticemail-client-ts-angular';
```

The example is a function that runs in an Angular injection context. Inject `ContactsService`.

```typescript
export async function exportContacts(): Promise<void> {
  const contacts = inject(ContactsService);
```

Call `contactsExportAllPost`. Its arguments are positional: the file format (`Csv`, `Xml` or `Json`), the compression (`None` or `Zip`) and the file name. To export only some contacts, call `contactsExportByRulePost` with a rule (for example `Status = Engaged`) or `contactsExportPost` with a list of emails. The API returns the download link in `data`.

If the API answers with an error, the Observable fails with an `HttpErrorResponse`: the `catch` block prints its status and the `code` from the API's `application/problem+json` body (for example `validation_failed`). Anything else is rethrown.

```typescript
  try {
    const exported = await firstValueFrom(
      contacts.contactsExportAllPost(
        ContactExportFileFormat.Csv, // fileFormat
        ContactExportCompressionFormat.None, // compressionFormat
        'exported.csv', // fileName
      ),
    );
    console.log(exported.data);
  } catch (error) {
    if (error instanceof HttpErrorResponse) {
      console.error(`Elastic Email API error ${error.status}: ${error.error?.code}`);
    } else {
      throw error;
    }
  }
}
```

## The whole code to copy and paste

```typescript
/*
 * Export contacts
 * Starts an export of your contacts to a CSV file and prints the download link.
 * Other options: fileFormat Csv, Xml or Json; compressionFormat None or Zip.
 * To export only some contacts, use contactsExportByRulePost (a rule such as "Status = Engaged")
 * or contactsExportPost (a list of emails).
 *
 * Required access level: Export
 *
 * Server-side only (Angular SSR or Node). The API key comes from ELASTICEMAIL_API_KEY
 * through the Configuration provider described in examples/README.md.
 */
import { inject } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import {
  ContactExportCompressionFormat,
  ContactExportFileFormat,
  ContactsService,
} from '@elasticemail/elasticemail-client-ts-angular';

export async function exportContacts(): Promise<void> {
  const contacts = inject(ContactsService);

  try {
    const exported = await firstValueFrom(
      contacts.contactsExportAllPost(
        ContactExportFileFormat.Csv, // fileFormat
        ContactExportCompressionFormat.None, // compressionFormat
        'exported.csv', // fileName
      ),
    );
    console.log(exported.data);
  } catch (error) {
    if (error instanceof HttpErrorResponse) {
      console.error(`Elastic Email API error ${error.status}: ${error.error?.code}`);
    } else {
      throw error;
    }
  }
}
```

## Run the code

Call `exportContacts()` from server-side code that runs in an injection context, or run it from Node with the runner in [Run an example from Node](../README.md#run-an-example-from-node):

```bash
npx tsx run.ts
```
