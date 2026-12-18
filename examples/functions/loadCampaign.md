# Load Campaign

*Required Access Level: ViewCampaigns*

This example loads one campaign by name: its status, recipients, sender, subject and template.

> [!IMPORTANT]
> Run this on a server only: in [Angular SSR](https://angular.dev/guide/ssr) server code or a Node script, never in browser code. Anything in your browser bundle can be read by anyone who loads the page, and the browser can't read environment variables anyway. A browser app should call your own backend, which calls Elastic Email.

## Preparation

1. Install the SDK: `npm install @elasticemail/elasticemail-client-ts-angular`.
2. Create an API key with the **ViewCampaigns** access level in your [API settings](https://docs.elasticemail.com/docs/create-api-key) and put it in the `ELASTICEMAIL_API_KEY` environment variable.
3. Provide `HttpClient` and a `Configuration` that reads `process.env.ELASTICEMAIL_API_KEY`, as shown in [Configure the client](../README.md#configure-the-client).

Then create `loadCampaign.ts` with the code below and replace the sample values (email addresses, names) with your own.

## Let's dig into the code

Import Angular's `inject`, `HttpErrorResponse` for API errors, RxJS `firstValueFrom` to turn the returned `Observable` into a `Promise`, and the SDK types:

```typescript
import { inject } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { CampaignsService } from '@elasticemail/elasticemail-client-ts-angular';
```

The example is a function that runs in an Angular injection context. Inject `CampaignsService`.

```typescript
export async function loadCampaign(): Promise<void> {
  const campaigns = inject(CampaignsService);
```

Name the campaign to load.

```typescript
  const name = 'hello campaign';
```

Call `campaignsByCampaignnameGet` and print the campaign from `data`.

If the API answers with an error, the Observable fails with an `HttpErrorResponse`: the `catch` block prints its status and the `code` from the API's `application/problem+json` body (for example `validation_failed`). Anything else is rethrown.

```typescript
  try {
    const campaign = await firstValueFrom(campaigns.campaignsByCampaignnameGet(name));
    console.log(campaign.data);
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
 * Load campaign
 * Loads one campaign by name: its status, recipients, sender, subject and template.
 *
 * Required access level: ViewCampaigns
 *
 * Server-side only (Angular SSR or Node). The API key comes from ELASTICEMAIL_API_KEY
 * through the Configuration provider described in examples/README.md.
 */
import { inject } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { CampaignsService } from '@elasticemail/elasticemail-client-ts-angular';

export async function loadCampaign(): Promise<void> {
  const campaigns = inject(CampaignsService);

  const name = 'hello campaign';

  try {
    const campaign = await firstValueFrom(campaigns.campaignsByCampaignnameGet(name));
    console.log(campaign.data);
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

Call `loadCampaign()` from server-side code that runs in an injection context, or run it from Node with the runner in [Run an example from Node](../README.md#run-an-example-from-node):

```bash
npx tsx run.ts
```
