# Add List

*Required Access Level: ModifyContacts*

This example creates a contact list. `Emails` are existing contacts to put on it; leave it out to create the list with all your contacts.

> [!IMPORTANT]
> Run this on a server only: in [Angular SSR](https://angular.dev/guide/ssr) server code or a Node script, never in browser code. Anything in your browser bundle can be read by anyone who loads the page, and the browser can't read environment variables anyway. A browser app should call your own backend, which calls Elastic Email.

## Preparation

1. Install the SDK: `npm install @elasticemail/elasticemail-client-ts-angular`.
2. Create an API key with the **ModifyContacts** access level in your [API settings](https://docs.elasticemail.com/docs/create-api-key) and put it in the `ELASTICEMAIL_API_KEY` environment variable.
3. Provide `HttpClient` and a `Configuration` that reads `process.env.ELASTICEMAIL_API_KEY`, as shown in [Configure the client](../README.md#configure-the-client).

Then create `addList.ts` with the code below and replace the sample values (email addresses, names) with your own.

## Let's dig into the code

Import Angular's `inject`, `HttpErrorResponse` for API errors, RxJS `firstValueFrom` to turn the returned `Observable` into a `Promise`, and the SDK types:

```typescript
import { inject } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { ListsService, ListToAdd } from '@elasticemail/elasticemail-client-ts-angular';
```

The example is a function that runs in an Angular injection context. Inject `ListsService`.

```typescript
export async function addList(): Promise<void> {
  const lists = inject(ListsService);
```

Describe the list: its `Name`, whether its contacts may unsubscribe, and the contacts to put on it.

```typescript
  const list: ListToAdd = {
    Name: 'Best contacts',
    AllowUnsubscribe: true,
    Emails: ['johnsmith@domain.com'],
  };
```

Call `listsPost`. The API returns the new list in `data`.

If the API answers with an error, the Observable fails with an `HttpErrorResponse`: the `catch` block prints its status and the `code` from the API's `application/problem+json` body (for example `validation_failed`). Anything else is rethrown.

```typescript
  try {
    const created = await firstValueFrom(lists.listsPost(list));
    console.log(created.data);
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
 * Add list
 * Creates a contact list. Emails are existing contacts to put on it;
 * leave Emails out to create the list with all your contacts.
 *
 * Required access level: ModifyContacts
 *
 * Server-side only (Angular SSR or Node). The API key comes from ELASTICEMAIL_API_KEY
 * through the Configuration provider described in examples/README.md.
 */
import { inject } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { ListsService, ListToAdd } from '@elasticemail/elasticemail-client-ts-angular';

export async function addList(): Promise<void> {
  const lists = inject(ListsService);

  const list: ListToAdd = {
    Name: 'Best contacts',
    AllowUnsubscribe: true,
    Emails: ['johnsmith@domain.com'],
  };

  try {
    const created = await firstValueFrom(lists.listsPost(list));
    console.log(created.data);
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

Call `addList()` from server-side code that runs in an injection context, or run it from Node with the runner in [Run an example from Node](../README.md#run-an-example-from-node):

```bash
npx tsx run.ts
```
