<!-- BEGIN GENERATED:logo -->
<div align="center">

<img src=".github/ee-logo.png" alt="Elastic Email" width="96" />
<!-- END GENERATED:logo -->

# Elastic Email Angular SDK

<!-- BEGIN GENERATED:header -->
The official Angular client library for the [Elastic Email](https://elasticemail.com) REST API v5, built on Angular's `HttpClient` and RxJS.

[![npm](https://img.shields.io/npm/v/@elasticemail/elasticemail-client-ts-angular?logo=npm&label=npm&color=CB3837)](https://www.npmjs.com/package/@elasticemail/elasticemail-client-ts-angular)
[![npm downloads](https://img.shields.io/npm/dm/@elasticemail/elasticemail-client-ts-angular?logo=npm&label=downloads&color=CB3837)](https://www.npmjs.com/package/@elasticemail/elasticemail-client-ts-angular)
[![Angular](https://img.shields.io/badge/Angular-19-DD0031?logo=angular&logoColor=white)](https://angular.dev)
[![API](https://img.shields.io/badge/API-v5-0A7BBB)](https://docs.elasticemail.com/docs/api-reference/v5)
[![OpenAPI Generator](https://img.shields.io/badge/generated%20by-OpenAPI%20Generator-6BA539?logo=openapiinitiative&logoColor=white)](https://openapi-generator.tech)
[![MCP](https://img.shields.io/badge/MCP-compatible-5A45FF)](#use-with-ai-agents)
[![License: MIT](https://img.shields.io/github/license/ElasticEmail/elasticemail-ts-angular?color=yellow)](LICENSE)

[![Latest release](https://img.shields.io/github/v/release/ElasticEmail/elasticemail-ts-angular?logo=github&label=release)](https://github.com/ElasticEmail/elasticemail-ts-angular/releases)
[![Last commit](https://img.shields.io/github/last-commit/ElasticEmail/elasticemail-ts-angular?logo=github)](https://github.com/ElasticEmail/elasticemail-ts-angular/commits/master)
[![Open issues](https://img.shields.io/github/issues/ElasticEmail/elasticemail-ts-angular?logo=github)](https://github.com/ElasticEmail/elasticemail-ts-angular/issues)
[![GitHub stars](https://img.shields.io/github/stars/ElasticEmail/elasticemail-ts-angular?style=flat&logo=github)](https://github.com/ElasticEmail/elasticemail-ts-angular/stargazers)

[What it does](#what-it-does) •
[Installation](#installation) •
[Quick start](#quick-start) •
[Examples](#examples) •
[API reference](#api-reference) •
[Models](#models) •
[Contributing](#contributing)

</div>

---
<!-- END GENERATED:header -->

<p align="center">
  <img src=".github/quickstart.gif" alt="Sending a transactional email and loading delivery statistics with the Elastic Email Angular SDK" width="820" />
</p>

## What it does

Elastic Email sends email for businesses: the receipts, password resets and other messages an app sends one at a time, and the newsletters and campaigns that go out to a whole contact list.

This library lets your own software use Elastic Email without anyone opening the Elastic Email app. It could send an order confirmation the moment someone buys, add every new sign-up to a mailing list, pause a campaign when a product sells out, or put last week's open and click numbers on your company dashboard.

You'll need an Elastic Email account with an API key, and someone comfortable writing TypeScript. If you'd rather have an AI assistant such as Claude do this work, see [Use with AI agents](#use-with-ai-agents). That route needs no programming.

## What you can do

You can send one email or thousands, with your own content or a saved template, and attach files. Every send gets a transaction ID that you can use later to see what happened to it.

Contacts can be added, updated, imported from a CSV file and exported. You can group them into lists, or into segments that follow a rule, such as everyone who opened an email in the last 30 days. Campaigns go out to those lists and segments, and you can schedule them, pause them or split-test versions against each other.

Statistics show how many emails were delivered, opened, clicked or bounced, for the whole account or for one campaign, and the event log has the same detail for each message. Addresses that bounced or unsubscribed go on a suppression list, so you don't email them again by mistake. You can also check that addresses are valid before you send to them.

Elastic Email can tell your software when something happens to a message, such as a delivery, an open or a bounce, by posting it to a web address you choose (a webhook). Email that arrives at your domain can be forwarded or passed to your server too.

Setup is covered as well: verifying your sending domains, managing API keys, and running sub-accounts for clients or teams.

### For TypeScript developers

- **Transactional and bulk email.** Send single messages, bulk campaigns or CSV merge-file sends.
- **Safe retries.** Add an optional `Idempotency-Key` to a send so a retried request never delivers the same email twice.
- **Contacts, lists and segments.** Add, update, import, export and bulk-delete contacts.
- **Campaigns and automations.** Create, update, pause and trigger automations for a contact.
- **Templates, files and attachments.** Manage templates and uploaded files.
- **Domains.** Verify sending domains and check SPF, DKIM, tracking and certificate status.
- **Webhooks and inbound routes.** Receive delivery events, optionally signed with HMAC-SHA256 and sent as JSON, and route incoming mail.
- **Statistics, events and suppressions.** Track delivery, bounces, complaints and unsubscribes.
- **Subaccounts and security.** Manage subaccounts and API keys.
- **Angular-native.** Every API class is an injectable service (`providedIn: 'root'`) built on `HttpClient`. Methods return RxJS `Observable`s, and every request and response has a TypeScript type.

## How it works

<p align="center">
  <img src=".github/how-it-works.svg" alt="Your app calls the Elastic Email REST API through this SDK, AI agents use the hosted MCP server, and Elastic Email posts message events to your webhook endpoint" width="900" />
</p>

Your program talks to Elastic Email through this library, using an API key. AI assistants such as Claude can do many of the same things through the Elastic Email MCP server. When something happens to a message you sent, Elastic Email can post the news straight to your server as a webhook, or your program can read it from the event log later. Webhooks can be signed, so your server can check they really came from Elastic Email.

## Requirements

| Platform | Version |
| --- | --- |
| Angular | 19 (`@angular/core` and `@angular/common` `^19.0.0`) |
| RxJS | `^7.4.0` |
| TypeScript | `>=5.5.0 <5.7.0` |

You'll also need an Elastic Email **API key**. You can create one in your [API settings](https://app.elasticemail.com/marketing/settings/new/manage-api). Each endpoint's documentation lists the access level it needs.

## Installation

Install the [`@elasticemail/elasticemail-client-ts-angular`](https://www.npmjs.com/package/@elasticemail/elasticemail-client-ts-angular) package from npm:

<!-- BEGIN GENERATED:install -->
```bash
npm install @elasticemail/elasticemail-client-ts-angular
```
<!-- END GENERATED:install -->

Or with yarn or pnpm:

```bash
yarn add @elasticemail/elasticemail-client-ts-angular
pnpm add @elasticemail/elasticemail-client-ts-angular
```

Angular and RxJS are peer dependencies, so the SDK uses the versions your app already has. The package is built with [ng-packagr](https://github.com/ng-packagr/ng-packagr) in the Angular Package Format, so there's nothing to compile.

## Quick start

> [!IMPORTANT]
> Elastic Email only sends from verified domains. Before your first send, [verify your sending domain](https://docs.elasticemail.com/docs/verify-domain) and use an address on that domain as the sender.

> [!IMPORTANT]
> Never ship your API key to a browser. Anything in your Angular bundle can be read by anyone who loads the page. Use the SDK with a key only in server-side code (for example [Angular SSR](https://angular.dev/guide/ssr)), or point the browser build at your own backend, which adds the key. See [Call through your own backend](#call-through-your-own-backend).

### Configure the client

Provide `HttpClient` and a `Configuration` with your API key. With Angular SSR, put the key in the server config (`app.config.server.ts`) so it never reaches the browser bundle:

```typescript
// app.config.server.ts
import { mergeApplicationConfig, ApplicationConfig } from '@angular/core';
import { provideServerRendering } from '@angular/platform-server';
import { Configuration } from '@elasticemail/elasticemail-client-ts-angular';
import { appConfig } from './app.config';

const serverConfig: ApplicationConfig = {
  providers: [
    provideServerRendering(),
    {
      provide: Configuration,
      useFactory: () => new Configuration({
        credentials: { apikey: () => process.env['ELASTICEMAIL_API_KEY'] },
      }),
    },
  ],
};

export const config = mergeApplicationConfig(appConfig, serverConfig);
```

```typescript
// app.config.ts
import { ApplicationConfig } from '@angular/core';
import { provideHttpClient, withFetch } from '@angular/common/http';

export const appConfig: ApplicationConfig = {
  providers: [provideHttpClient(withFetch())],
};
```

The API services (`EmailsService`, `ContactsService`…) are `providedIn: 'root'`, so you inject them directly. You don't need to import `ApiModule`.

> [!TIP]
> Keep your API key out of source code. Load it from an environment variable, a `.env` file that isn't committed, or a secrets manager.

### Send a transactional email

```typescript
import { Injectable, inject } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import {
  EmailBodyType,
  EmailsService,
  TransactionalEmail,
} from '@elasticemail/elasticemail-client-ts-angular';

@Injectable({ providedIn: 'root' })
export class WelcomeMailer {
  private readonly emails = inject(EmailsService);

  async sendWelcome(to: string): Promise<void> {
    const message: TransactionalEmail = {
      Recipients: {
        To: [to],
      },
      Content: {
        From: 'My App <no-reply@yourdomain.com>',
        Subject: 'Welcome aboard!',
        Body: [
          { ContentType: EmailBodyType.Html, Content: '<h1>Hello!</h1><p>Thanks for signing up.</p>' },
          { ContentType: EmailBodyType.PlainText, Content: 'Hello! Thanks for signing up.' },
        ],
      },
    };

    try {
      const result = await firstValueFrom(this.emails.emailsTransactionalPost(message));
      console.log(`Sent. TransactionId: ${result.data.TransactionId}, MessageId: ${result.data.MessageId}`);
    } catch (error) {
      if (error instanceof HttpErrorResponse) {
        // The body is application/problem+json with a stable code, e.g. validation_failed.
        console.error(`Elastic Email API error ${error.status}: ${error.error?.code}`);
      } else {
        throw error;
      }
    }
  }
}
```

The `From` address must use a domain you've [verified in your Elastic Email account](https://docs.elasticemail.com/docs/verify-domain).

> [!NOTE]
> Each method returns a cold `Observable`: nothing is sent until you subscribe (or call `firstValueFrom`). By default it emits the response body: an envelope whose `data` holds the result (an array plus `page` for lists), next to `state`, `blockers` and `next_steps`. Pass `'response'` as the `observe` argument to get the full `HttpResponse`, or `'events'` for progress events. Field names match the API's PascalCase names (`Recipients`, `Content`, `TransactionId`…). A failed call errors with an `HttpErrorResponse` whose `error` is the `application/problem+json` body: `code` (such as `unauthenticated`, `validation_failed` or `domain_not_found`), `title`, `detail`, `status` and `blockers`.

### Retry a send safely (Idempotency-Key)

Pass an idempotency key with a send so that retrying after a timeout or a dropped connection can't deliver the email twice. If the same key comes back with the same body within 24 hours, the API returns the stored response (same `TransactionId`) instead of sending again. Generate a new key for every send and reuse it only to retry that send with an identical body: a different body gets `422` (`idempotency_key_reused`), a retry while the first request is still running gets `409` (`idempotency_key_in_progress`), and `503` (`idempotency_key_unconfirmed`) means the key couldn't be checked, so retry later with the same key. Sends without a key work as before.

```typescript
const idempotencyKey = crypto.randomUUID(); // one key per send, reused only for its retries

// On a timeout, network error or 503, send again with the same message and the same key.
const response = await firstValueFrom(
  this.emails.emailsTransactionalPost(message, idempotencyKey, undefined, 'response'),
);
console.log(`HTTP ${response.status}, TransactionId: ${response.body?.data.TransactionId}`);
```

The key is the optional second argument of `emailsTransactionalPost` and `emailsPost`, and the third (after the files) of `emailsTransactionalWithAttachmentsPost`, `emailsWithAttachmentsPost` and `emailsMergeFilePost`. The sub-account header `xElasticEmailImpersonateAs` comes next, so `observe` comes after it.

### Send from a template with merge fields

```typescript
this.emails.emailsTransactionalPost({
  Recipients: { To: ['john.doe@example.com'] },
  Content: {
    From: 'My App <no-reply@yourdomain.com>',
    TemplateName: 'welcome-template',
    Merge: [{ Name: 'firstname', Value: 'John' }],
  },
}).subscribe(result => console.log(result.data.TransactionId));
```

### Call through your own backend

In a browser build, leave the key out and set `basePath` to an endpoint on your own server that adds the `X-Auth-Token` header and forwards the request to `https://api.elasticemail.com/v5`:

```typescript
// app.config.ts (browser)
import { Configuration } from '@elasticemail/elasticemail-client-ts-angular';

providers: [
  provideHttpClient(withFetch()),
  { provide: Configuration, useValue: new Configuration({ basePath: '/api/elasticemail' }) },
],
```

You can also provide the base path on its own with the `BASE_PATH` injection token: `{ provide: BASE_PATH, useValue: '/api/elasticemail' }`.

### Timeouts and headers

Requests go through Angular's `HttpClient`, so use an [interceptor](https://angular.dev/guide/http/interceptors) for headers, timeouts or retries on every call:

```typescript
import { HttpInterceptorFn, provideHttpClient, withFetch, withInterceptors } from '@angular/common/http';
import { timeout } from 'rxjs';

const elasticEmailInterceptor: HttpInterceptorFn = (req, next) =>
  next(req.clone({ setHeaders: { 'X-My-Header': 'x' } })).pipe(timeout(30000)); // ms

providers: [provideHttpClient(withFetch(), withInterceptors([elasticEmailInterceptor]))],
```

For a single call, pipe RxJS operators onto the returned `Observable`, e.g. `this.emails.emailsTransactionalPost(message).pipe(timeout(30000))`.

<details>
<summary><strong>Using <code>ApiModule</code> in an NgModule app</strong></summary>

```typescript
import { NgModule } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { ApiModule, Configuration } from '@elasticemail/elasticemail-client-ts-angular';

export function apiConfigFactory(): Configuration {
  return new Configuration({ basePath: '/api/elasticemail' });
}

@NgModule({
  imports: [ApiModule.forRoot(apiConfigFactory)],
  providers: [provideHttpClient()],
  declarations: [AppComponent],
  bootstrap: [AppComponent],
})
export class AppModule {}
```

Import `ApiModule` once, in your root module only. Importing it a second time throws `ApiModule is already loaded`.

</details>

<details>
<summary><strong>Customizing path parameter encoding</strong></summary>

By default only path parameters of style `simple`, and dates in `date-time` format, are encoded. Every Elastic Email path parameter uses the `simple` style, so most apps don't need to change this. To use your own encoder, pass `encodeParam` to the `Configuration`:

```typescript
import { Configuration, Param } from '@elasticemail/elasticemail-client-ts-angular';

new Configuration({
  encodeParam: (param: Param) => myParamEncoder(param),
});
```

</details>

### Create a signed webhook

Webhooks can sign every request with HMAC-SHA256 and send events as a `POST` with a JSON body. Both options are set when you create the webhook and can't be changed later. Webhooks created without them keep working as unsigned `GET` requests.

```typescript
import { inject } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { WebhookDelivery, WebhooksService } from '@elasticemail/elasticemail-client-ts-angular';

// Server-side only (e.g. Angular SSR): the secret must never reach the browser.
const webhooks = inject(WebhooksService);

const webhook = await firstValueFrom(webhooks.webhooksPost({
  Name: 'my-webhook',
  Url: 'https://your-app.example.com/webhook',
  Events: { Sent: true, Opened: true, Clicked: true },
  SigningEnabled: true,
  DeliveryMethod: WebhookDelivery.PostJson,
}));

// Returned only now: store it, e.g. as ELASTICEMAIL_WEBHOOK_SECRET.
console.log('Signing secret:', webhook.data.SigningSecret);
```

`SigningSecret` is returned only when the webhook is created and when you rotate it with `webhooksByWebhookidSecretRotatePost`, so store it right away. Each signed request carries `X-ElasticEmail-Timestamp` and `X-ElasticEmail-Signature: v1=<hex>`, where the signature is `hex(HMAC-SHA256(secret, "{timestamp}\n{METHOD}\n{path and query}\n{raw body}"))`. Verify it against the raw body before you parse the JSON, reject timestamps more than 5 minutes old, and compare in constant time. The [webhooks guide](https://github.com/ElasticEmail/elasticemail-examples/blob/main/docs/webhooks.md) and the [examples repository](https://github.com/ElasticEmail/elasticemail-examples) have ready-made handlers.

## Examples

The [examples](examples/README.md) folder has one short example per common operation: sending email, contacts, lists, templates, campaigns and statistics. Each is an async function that injects an SDK service and makes one call, with a walkthrough next to it. They run server-side only (Angular SSR or Node) and read the API key from `ELASTICEMAIL_API_KEY`; [examples/README.md](examples/README.md) shows the client setup and how to run one from Node.

<details>
<summary><strong>Snippets in this repository</strong></summary>

Function ||
------------ | -------------
[addCampaign](examples/functions/addCampaign.ts) | [readme](examples/functions/addCampaign.md)
[addContacts](examples/functions/addContacts.ts) | [readme](examples/functions/addContacts.md)
[addList](examples/functions/addList.ts) | [readme](examples/functions/addList.md)
[addTemplate](examples/functions/addTemplate.ts) | [readme](examples/functions/addTemplate.md)
[deleteCampaign](examples/functions/deleteCampaign.ts) | [readme](examples/functions/deleteCampaign.md)
[deleteContact](examples/functions/deleteContact.ts) | [readme](examples/functions/deleteContact.md)
[deleteContacts](examples/functions/deleteContacts.ts) | [readme](examples/functions/deleteContacts.md)
[deleteList](examples/functions/deleteList.ts) | [readme](examples/functions/deleteList.md)
[deleteTemplate](examples/functions/deleteTemplate.ts) | [readme](examples/functions/deleteTemplate.md)
[exportContacts](examples/functions/exportContacts.ts) | [readme](examples/functions/exportContacts.md)
[loadCampaign](examples/functions/loadCampaign.ts) | [readme](examples/functions/loadCampaign.md)
[loadCampaignsStats](examples/functions/loadCampaignsStats.ts) | [readme](examples/functions/loadCampaignsStats.md)
[loadChannelsStats](examples/functions/loadChannelsStats.ts) | [readme](examples/functions/loadChannelsStats.md)
[loadList](examples/functions/loadList.ts) | [readme](examples/functions/loadList.md)
[loadStatistics](examples/functions/loadStatistics.ts) | [readme](examples/functions/loadStatistics.md)
[loadTemplate](examples/functions/loadTemplate.ts) | [readme](examples/functions/loadTemplate.md)
[sendBulkEmails](examples/functions/sendBulkEmails.ts) | [readme](examples/functions/sendBulkEmails.md)
[sendTransactionalEmails](examples/functions/sendTransactionalEmails.ts) | [readme](examples/functions/sendTransactionalEmails.md)
[sendTransactionalEmailsWithAttachment](examples/functions/sendTransactionalEmailsWithAttachment.ts) | [readme](examples/functions/sendTransactionalEmailsWithAttachment.md)
[updateCampaign](examples/functions/updateCampaign.ts) | [readme](examples/functions/updateCampaign.md)
[uploadContacts](examples/functions/uploadContacts.ts) | [readme](examples/functions/uploadContacts.md)

</details>

More complete, runnable samples are in the **[Elastic Email examples repository](https://github.com/ElasticEmail/elasticemail-examples)**. It covers transactional email, SMTP, webhooks, inbound email, contacts and serverless platforms across 20+ languages and frameworks.

- 🟢 [Node.js examples](https://github.com/ElasticEmail/elasticemail-examples/tree/main/nodejs-elasticemail-examples) (server-side TypeScript, for the backend your Angular app calls)
- 📂 [All examples](https://github.com/ElasticEmail/elasticemail-examples)

## Authentication

| Scheme | Header | Used for |
| --- | --- | --- |
| `apikey` | `X-Auth-Token` | All API calls. Set it with `new Configuration({ credentials: { apikey } })` |

## Use with AI agents

Elastic Email hosts an MCP server at `https://mcp.elasticemail.com`. Connect Claude, Cursor, VS Code or another MCP client to it and sign in with your Elastic Email account, or send an API key in the `X-Auth-Token` header. The assistant can then send email, manage contacts, lists, segments and campaigns, and read campaign statistics for you. Setup for each client is in [elasticemail-mcp-server](https://github.com/ElasticEmail/elasticemail-mcp-server).

Things to ask an agent once it's connected:

- "How did my campaigns do this month? Rank them by click rate."
- "Add jane@example.com and tom@example.com to the Newsletter list."
- "Send a test of the Spring Sale template to me at me@example.com."
- "Pause the Black Friday campaign and tell me how many people it has reached so far."

## API limits

<!-- BEGIN GENERATED:api-limits -->
- Up to **20 concurrent connections** per account. Past the rate limit the API returns `429` with the code `rate_limited`: wait the `poll.after_seconds` it gives and retry
- A request with no response for about **50 seconds** fails with a gateway error (`5xx`)
- Up to **50 recipients** per `POST /emails/transactional` and **1000 contacts or suppressions** per upload (`413` above that). For more recipients, send one bulk `POST /emails`
<!-- END GENERATED:api-limits -->

## API reference

<!-- BEGIN GENERATED:api-reference -->
All URIs are relative to `https://api.elasticemail.com/v5`. The SDK covers **130 endpoints** across 16 injectable services: `CampaignsService`, `ContactsService`, `DomainsService`, `EmailsService`, `EventsService`, `FilesService`, `InboundRoutesService`, `ListsService`, `SecurityService`, `SegmentsService`, `StatisticsService`, `SubAccountsService`, `SuppressionsService`, `TemplatesService`, `VerificationsService` and `WebhooksService`.

<details>
<summary><strong>Show all endpoints</strong></summary>

Class | Method | HTTP request | Description
------------ | ------------- | ------------- | -------------
*CampaignsService* | [**campaignsAutomationByAutomationnameTriggerPost**](api/campaigns.service.ts) | **POST** /campaigns/automation/{automationName}/trigger | Trigger Automation for Contact
*CampaignsService* | [**campaignsByCampaignnameDelete**](api/campaigns.service.ts) | **DELETE** /campaigns/{campaignName} | Delete Campaign
*CampaignsService* | [**campaignsByCampaignnameGet**](api/campaigns.service.ts) | **GET** /campaigns/{campaignName} | Load Campaign
*CampaignsService* | [**campaignsByCampaignnamePausePut**](api/campaigns.service.ts) | **PUT** /campaigns/{campaignName}/pause | Pause Campaign
*CampaignsService* | [**campaignsByCampaignnamePut**](api/campaigns.service.ts) | **PUT** /campaigns/{campaignName} | Update Campaign
*CampaignsService* | [**campaignsGet**](api/campaigns.service.ts) | **GET** /campaigns | List Campaigns
*CampaignsService* | [**campaignsPost**](api/campaigns.service.ts) | **POST** /campaigns | Add Campaign
*ContactsService* | [**contactsByEmailDelete**](api/contacts.service.ts) | **DELETE** /contacts/{email} | Delete Contact
*ContactsService* | [**contactsByEmailGet**](api/contacts.service.ts) | **GET** /contacts/{email} | Get Contact
*ContactsService* | [**contactsByEmailHistoryGet**](api/contacts.service.ts) | **GET** /contacts/{email}/history | Load Contact History
*ContactsService* | [**contactsByEmailPatch**](api/contacts.service.ts) | **PATCH** /contacts/{email} | Update Contact
*ContactsService* | [**contactsDeleteBy-rulePost**](api/contacts.service.ts) | **POST** /contacts/delete/by-rule | Delete Contacts by Rule
*ContactsService* | [**contactsDeletePost**](api/contacts.service.ts) | **POST** /contacts/delete | Delete Contacts
*ContactsService* | [**contactsExportAllPost**](api/contacts.service.ts) | **POST** /contacts/export/all | Export All Contacts
*ContactsService* | [**contactsExportBy-rulePost**](api/contacts.service.ts) | **POST** /contacts/export/by-rule | Export Contacts by Rule
*ContactsService* | [**contactsExportByIdStatusGet**](api/contacts.service.ts) | **GET** /contacts/export/{id}/status | Get Contact Export Status
*ContactsService* | [**contactsExportPost**](api/contacts.service.ts) | **POST** /contacts/export | Export Contacts
*ContactsService* | [**contactsGet**](api/contacts.service.ts) | **GET** /contacts | List Contacts
*ContactsService* | [**contactsImportFrom-urlPost**](api/contacts.service.ts) | **POST** /contacts/import/from-url | Import Contacts from URL
*ContactsService* | [**contactsImportPost**](api/contacts.service.ts) | **POST** /contacts/import | Import Contacts
*ContactsService* | [**contactsPost**](api/contacts.service.ts) | **POST** /contacts | Add Contacts
*DomainsService* | [**domainsByDomainDelete**](api/domains.service.ts) | **DELETE** /domains/{domain} | Delete Domain
*DomainsService* | [**domainsByDomainDkimPost**](api/domains.service.ts) | **POST** /domains/{domain}/dkim | Generate DKIM Keys
*DomainsService* | [**domainsByDomainGet**](api/domains.service.ts) | **GET** /domains/{domain} | Load Domain
*DomainsService* | [**domainsByDomainPut**](api/domains.service.ts) | **PUT** /domains/{domain} | Update Domain
*DomainsService* | [**domainsByDomainRestrictedGet**](api/domains.service.ts) | **GET** /domains/{domain}/restricted | Check Domain Restriction
*DomainsService* | [**domainsByDomainVerificationPut**](api/domains.service.ts) | **PUT** /domains/{domain}/verification | Verify Domain
*DomainsService* | [**domainsByEmailDefaultPatch**](api/domains.service.ts) | **PATCH** /domains/{email}/default | Set Default Sender
*DomainsService* | [**domainsGet**](api/domains.service.ts) | **GET** /domains | List Domains
*DomainsService* | [**domainsPost**](api/domains.service.ts) | **POST** /domains | Add Domain
*EmailsService* | [**emailsByMessageidViewGet**](api/emails.service.ts) | **GET** /emails/{messageId}/view | View Email
*EmailsService* | [**emailsByTransactionidStatusGet**](api/emails.service.ts) | **GET** /emails/{transactionId}/status | Get Send Status
*EmailsService* | [**emailsMerge-filePost**](api/emails.service.ts) | **POST** /emails/merge-file | Send Email To A CSV File
*EmailsService* | [**emailsPost**](api/emails.service.ts) | **POST** /emails | Send Bulk Email
*EmailsService* | [**emailsTransactionalPost**](api/emails.service.ts) | **POST** /emails/transactional | Send Transactional Email
*EmailsService* | [**emailsTransactionalWith-attachmentsPost**](api/emails.service.ts) | **POST** /emails/transactional/with-attachments | Send Transactional Email With Attachments
*EmailsService* | [**emailsWith-attachmentsPost**](api/emails.service.ts) | **POST** /emails/with-attachments | Send Bulk Email With Attachments
*EventsService* | [**eventsByTransactionidGet**](api/events.service.ts) | **GET** /events/{transactionId} | List Transaction Events
*EventsService* | [**eventsChannelsByNameExportPost**](api/events.service.ts) | **POST** /events/channels/{name}/export | Export Channel Events
*EventsService* | [**eventsChannelsByNameGet**](api/events.service.ts) | **GET** /events/channels/{name} | List Channel Events
*EventsService* | [**eventsChannelsExportByIdStatusGet**](api/events.service.ts) | **GET** /events/channels/export/{id}/status | Get Channel Event Export Status
*EventsService* | [**eventsExportByIdStatusGet**](api/events.service.ts) | **GET** /events/export/{id}/status | Get Event Export Status
*EventsService* | [**eventsExportPost**](api/events.service.ts) | **POST** /events/export | Export Events
*EventsService* | [**eventsGet**](api/events.service.ts) | **GET** /events | List Events
*EventsService* | [**eventsMessagesByMsgidGet**](api/events.service.ts) | **GET** /events/messages/{msgid} | Load Message Event History
*FilesService* | [**filesByNameDelete**](api/files.service.ts) | **DELETE** /files/{name} | Delete File
*FilesService* | [**filesByNameGet**](api/files.service.ts) | **GET** /files/{name} | Download File
*FilesService* | [**filesByNameInfoGet**](api/files.service.ts) | **GET** /files/{name}/info | Load File Details
*FilesService* | [**filesGet**](api/files.service.ts) | **GET** /files | List Files
*FilesService* | [**filesPost**](api/files.service.ts) | **POST** /files | Upload File
*InboundRoutesService* | [**inboundroutesByRouteidDelete**](api/inboundRoutes.service.ts) | **DELETE** /inbound-routes/{routeId} | Delete Inbound Route
*InboundRoutesService* | [**inboundroutesByRouteidGet**](api/inboundRoutes.service.ts) | **GET** /inbound-routes/{routeId} | Load Inbound Route
*InboundRoutesService* | [**inboundroutesByRouteidPatch**](api/inboundRoutes.service.ts) | **PATCH** /inbound-routes/{routeId} | Update Inbound Route
*InboundRoutesService* | [**inboundroutesGet**](api/inboundRoutes.service.ts) | **GET** /inbound-routes | List Inbound Routes
*InboundRoutesService* | [**inboundroutesOrderPut**](api/inboundRoutes.service.ts) | **PUT** /inbound-routes/order | Change Inbound Route Order
*InboundRoutesService* | [**inboundroutesPost**](api/inboundRoutes.service.ts) | **POST** /inbound-routes | Add Inbound Route
*ListsService* | [**listsByListnameContactsAllPost**](api/lists.service.ts) | **POST** /lists/{listName}/contacts/all | Add All Contacts to List
*ListsService* | [**listsByListnameContactsBy-rulePost**](api/lists.service.ts) | **POST** /lists/{listName}/contacts/by-rule | Add Contacts to List by Rule
*ListsService* | [**listsByListnameContactsGet**](api/lists.service.ts) | **GET** /lists/{listName}/contacts | List Contacts in List
*ListsService* | [**listsByListnameContactsPost**](api/lists.service.ts) | **POST** /lists/{listName}/contacts | Add Contacts to List
*ListsService* | [**listsByListnameContactsRemoveAllPost**](api/lists.service.ts) | **POST** /lists/{listName}/contacts/remove/all | Remove All Contacts from List
*ListsService* | [**listsByListnameContactsRemoveBy-rulePost**](api/lists.service.ts) | **POST** /lists/{listName}/contacts/remove/by-rule | Remove Contacts from List by Rule
*ListsService* | [**listsByListnameContactsRemovePost**](api/lists.service.ts) | **POST** /lists/{listName}/contacts/remove | Remove Contacts from List
*ListsService* | [**listsByListnameDelete**](api/lists.service.ts) | **DELETE** /lists/{listName} | Delete List
*ListsService* | [**listsByListnameGet**](api/lists.service.ts) | **GET** /lists/{listName} | Get List
*ListsService* | [**listsByListnamePatch**](api/lists.service.ts) | **PATCH** /lists/{listName} | Update List
*ListsService* | [**listsGet**](api/lists.service.ts) | **GET** /lists | List Lists
*ListsService* | [**listsPost**](api/lists.service.ts) | **POST** /lists | Add List
*SecurityService* | [**securityApikeysByNameDelete**](api/security.service.ts) | **DELETE** /security/apikeys/{name} | Delete API Key
*SecurityService* | [**securityApikeysByNameGet**](api/security.service.ts) | **GET** /security/apikeys/{name} | Load API Key
*SecurityService* | [**securityApikeysByNamePatch**](api/security.service.ts) | **PATCH** /security/apikeys/{name} | Update API Key
*SecurityService* | [**securityApikeysGet**](api/security.service.ts) | **GET** /security/apikeys | List API Keys
*SecurityService* | [**securityApikeysPost**](api/security.service.ts) | **POST** /security/apikeys | Add API Key
*SecurityService* | [**securitySmtpByNameDelete**](api/security.service.ts) | **DELETE** /security/smtp/{name} | Delete SMTP Credential
*SecurityService* | [**securitySmtpByNameGet**](api/security.service.ts) | **GET** /security/smtp/{name} | Load SMTP Credential
*SecurityService* | [**securitySmtpByNamePatch**](api/security.service.ts) | **PATCH** /security/smtp/{name} | Update SMTP Credential
*SecurityService* | [**securitySmtpGet**](api/security.service.ts) | **GET** /security/smtp | List SMTP Credentials
*SecurityService* | [**securitySmtpPost**](api/security.service.ts) | **POST** /security/smtp | Add SMTP Credential
*SegmentsService* | [**segmentsBySegmentnameDelete**](api/segments.service.ts) | **DELETE** /segments/{segmentName} | Delete Segment
*SegmentsService* | [**segmentsBySegmentnameGet**](api/segments.service.ts) | **GET** /segments/{segmentName} | Get Segment
*SegmentsService* | [**segmentsBySegmentnamePatch**](api/segments.service.ts) | **PATCH** /segments/{segmentName} | Update Segment
*SegmentsService* | [**segmentsGet**](api/segments.service.ts) | **GET** /segments | List Segments
*SegmentsService* | [**segmentsPost**](api/segments.service.ts) | **POST** /segments | Add Segment
*StatisticsService* | [**statisticsCampaignsByNameGet**](api/statistics.service.ts) | **GET** /statistics/campaigns/{name} | Load Campaign Statistics
*StatisticsService* | [**statisticsCampaignsGet**](api/statistics.service.ts) | **GET** /statistics/campaigns | List Campaign Statistics
*StatisticsService* | [**statisticsChannelsByNameGet**](api/statistics.service.ts) | **GET** /statistics/channels/{name} | Load Channel Statistics
*StatisticsService* | [**statisticsChannelsGet**](api/statistics.service.ts) | **GET** /statistics/channels | List Channel Statistics
*StatisticsService* | [**statisticsGet**](api/statistics.service.ts) | **GET** /statistics | Load Account Statistics
*SubAccountsService* | [**subaccountsByEmailCreditsPatch**](api/subAccounts.service.ts) | **PATCH** /subaccounts/{email}/credits | Change Subaccount Credits
*SubAccountsService* | [**subaccountsByEmailDelete**](api/subAccounts.service.ts) | **DELETE** /subaccounts/{email} | Request Subaccount Deletion
*SubAccountsService* | [**subaccountsByEmailGet**](api/subAccounts.service.ts) | **GET** /subaccounts/{email} | Load Subaccount
*SubAccountsService* | [**subaccountsByEmailSettingsEmailPatch**](api/subAccounts.service.ts) | **PATCH** /subaccounts/{email}/settings/email | Update Subaccount Email Settings
*SubAccountsService* | [**subaccountsGet**](api/subAccounts.service.ts) | **GET** /subaccounts | List Subaccounts
*SubAccountsService* | [**subaccountsPost**](api/subAccounts.service.ts) | **POST** /subaccounts | Add Subaccount
*SuppressionsService* | [**suppressionsBouncesGet**](api/suppressions.service.ts) | **GET** /suppressions/bounces | List Bounced Suppressions
*SuppressionsService* | [**suppressionsBouncesImportPost**](api/suppressions.service.ts) | **POST** /suppressions/bounces/import | Import Bounced Suppressions
*SuppressionsService* | [**suppressionsBouncesPost**](api/suppressions.service.ts) | **POST** /suppressions/bounces | Add Bounced Suppressions
*SuppressionsService* | [**suppressionsByEmailDelete**](api/suppressions.service.ts) | **DELETE** /suppressions/{email} | Delete Suppression
*SuppressionsService* | [**suppressionsByEmailGet**](api/suppressions.service.ts) | **GET** /suppressions/{email} | Get Suppression
*SuppressionsService* | [**suppressionsComplaintsGet**](api/suppressions.service.ts) | **GET** /suppressions/complaints | List Complaint Suppressions
*SuppressionsService* | [**suppressionsComplaintsImportPost**](api/suppressions.service.ts) | **POST** /suppressions/complaints/import | Import Complaint Suppressions
*SuppressionsService* | [**suppressionsComplaintsPost**](api/suppressions.service.ts) | **POST** /suppressions/complaints | Add Complaint Suppressions
*SuppressionsService* | [**suppressionsGet**](api/suppressions.service.ts) | **GET** /suppressions | List Suppressions
*SuppressionsService* | [**suppressionsPost**](api/suppressions.service.ts) | **POST** /suppressions | Add Suppressions
*SuppressionsService* | [**suppressionsUnsubscribesGet**](api/suppressions.service.ts) | **GET** /suppressions/unsubscribes | List Unsubscribed Suppressions
*SuppressionsService* | [**suppressionsUnsubscribesImportPost**](api/suppressions.service.ts) | **POST** /suppressions/unsubscribes/import | Import Unsubscribed Suppressions
*SuppressionsService* | [**suppressionsUnsubscribesPost**](api/suppressions.service.ts) | **POST** /suppressions/unsubscribes | Add Unsubscribed Suppressions
*TemplatesService* | [**templatesByTemplatenameDelete**](api/templates.service.ts) | **DELETE** /templates/{templateName} | Delete Template
*TemplatesService* | [**templatesByTemplatenameGet**](api/templates.service.ts) | **GET** /templates/{templateName} | Get Template
*TemplatesService* | [**templatesByTemplatenamePut**](api/templates.service.ts) | **PUT** /templates/{templateName} | Update Template
*TemplatesService* | [**templatesCategoriesListGet**](api/templates.service.ts) | **GET** /templates/categories/list | List Templates by Category
*TemplatesService* | [**templatesGet**](api/templates.service.ts) | **GET** /templates | List Templates
*TemplatesService* | [**templatesPost**](api/templates.service.ts) | **POST** /templates | Add Template
*VerificationsService* | [**verificationsByEmailDelete**](api/verifications.service.ts) | **DELETE** /verifications/{email} | Delete Email Verification
*VerificationsService* | [**verificationsByEmailGet**](api/verifications.service.ts) | **GET** /verifications/{email} | Get Email Verification
*VerificationsService* | [**verificationsByEmailPost**](api/verifications.service.ts) | **POST** /verifications/{email} | Verify Email
*VerificationsService* | [**verificationsFilesByIdDelete**](api/verifications.service.ts) | **DELETE** /verifications/files/{id} | Delete Verification File
*VerificationsService* | [**verificationsFilesByIdDownloadGet**](api/verifications.service.ts) | **GET** /verifications/files/{id}/download | Get Verification File Download
*VerificationsService* | [**verificationsFilesByIdGet**](api/verifications.service.ts) | **GET** /verifications/files/{id} | Get Verification File
*VerificationsService* | [**verificationsFilesByIdResultsGet**](api/verifications.service.ts) | **GET** /verifications/files/{id}/results | List Verification File Results
*VerificationsService* | [**verificationsFilesByIdStartPost**](api/verifications.service.ts) | **POST** /verifications/files/{id}/start | Start Verification File
*VerificationsService* | [**verificationsFilesGet**](api/verifications.service.ts) | **GET** /verifications/files | List Verification Files
*VerificationsService* | [**verificationsFilesPost**](api/verifications.service.ts) | **POST** /verifications/files | Upload Verification File
*VerificationsService* | [**verificationsGet**](api/verifications.service.ts) | **GET** /verifications | List Email Verifications
*WebhooksService* | [**webhooksByWebhookidDelete**](api/webhooks.service.ts) | **DELETE** /webhooks/{webhookId} | Delete Webhook
*WebhooksService* | [**webhooksByWebhookidGet**](api/webhooks.service.ts) | **GET** /webhooks/{webhookId} | Load Webhook
*WebhooksService* | [**webhooksByWebhookidPatch**](api/webhooks.service.ts) | **PATCH** /webhooks/{webhookId} | Update Webhook
*WebhooksService* | [**webhooksByWebhookidSecretRotatePost**](api/webhooks.service.ts) | **POST** /webhooks/{webhookId}/secret/rotate | Rotate Webhook Signing Secret
*WebhooksService* | [**webhooksGet**](api/webhooks.service.ts) | **GET** /webhooks | List Webhooks
*WebhooksService* | [**webhooksPost**](api/webhooks.service.ts) | **POST** /webhooks | Add Webhook

</details>
<!-- END GENERATED:api-reference -->

## Models

<!-- BEGIN GENERATED:models -->
All models are TypeScript interfaces (or `as const` enums) exported from the package root.

<details>
<summary><strong>Show all 221 models</strong></summary>

 - [AccessLevel](model/accessLevel.ts)
 - [Api5Actor](model/api5Actor.ts)
 - [Api5AgentNote](model/api5AgentNote.ts)
 - [Api5Blocker](model/api5Blocker.ts)
 - [Api5DnsRecord](model/api5DnsRecord.ts)
 - [Api5Envelope](model/api5Envelope.ts)
 - [Api5Meta](model/api5Meta.ts)
 - [Api5NextStep](model/api5NextStep.ts)
 - [Api5Operation](model/api5Operation.ts)
 - [Api5Page](model/api5Page.ts)
 - [Api5Poll](model/api5Poll.ts)
 - [Api5Problem](model/api5Problem.ts)
 - [Api5RequestBody](model/api5RequestBody.ts)
 - [Api5RequestPart](model/api5RequestPart.ts)
 - [Api5State](model/api5State.ts)
 - [ApiKeyChanges](model/apiKeyChanges.ts)
 - [ApiKeyDetails](model/apiKeyDetails.ts)
 - [ApiKeyDetailsApi5Envelope](model/apiKeyDetailsApi5Envelope.ts)
 - [ApiKeyDetailsListApi5Envelope](model/apiKeyDetailsListApi5Envelope.ts)
 - [ApiKeyPreset](model/apiKeyPreset.ts)
 - [ApiKeyToAdd](model/apiKeyToAdd.ts)
 - [BulkEmail](model/bulkEmail.ts)
 - [BulkEmailRecipient](model/bulkEmailRecipient.ts)
 - [CampaignContent](model/campaignContent.ts)
 - [CampaignDeliveryOptimization](model/campaignDeliveryOptimization.ts)
 - [CampaignDetails](model/campaignDetails.ts)
 - [CampaignDetailsApi5Envelope](model/campaignDetailsApi5Envelope.ts)
 - [CampaignDetailsListApi5Envelope](model/campaignDetailsListApi5Envelope.ts)
 - [CampaignOptions](model/campaignOptions.ts)
 - [CampaignRecipients](model/campaignRecipients.ts)
 - [CampaignSplitOptimization](model/campaignSplitOptimization.ts)
 - [CampaignSplitOptions](model/campaignSplitOptions.ts)
 - [CampaignStatus](model/campaignStatus.ts)
 - [CampaignToSave](model/campaignToSave.ts)
 - [CampaignUtm](model/campaignUtm.ts)
 - [ChannelStatisticsSummary](model/channelStatisticsSummary.ts)
 - [ChannelStatisticsSummaryApi5Envelope](model/channelStatisticsSummaryApi5Envelope.ts)
 - [ChannelStatisticsSummaryListApi5Envelope](model/channelStatisticsSummaryListApi5Envelope.ts)
 - [ConsentTracking](model/consentTracking.ts)
 - [ContactActivity](model/contactActivity.ts)
 - [ContactAddOutcome](model/contactAddOutcome.ts)
 - [ContactAddition](model/contactAddition.ts)
 - [ContactAdditions](model/contactAdditions.ts)
 - [ContactAdditionsApi5Envelope](model/contactAdditionsApi5Envelope.ts)
 - [ContactChanges](model/contactChanges.ts)
 - [ContactConsent](model/contactConsent.ts)
 - [ContactCustomField](model/contactCustomField.ts)
 - [ContactDeleteOutcome](model/contactDeleteOutcome.ts)
 - [ContactDeletion](model/contactDeletion.ts)
 - [ContactDeletions](model/contactDeletions.ts)
 - [ContactDeletionsApi5Envelope](model/contactDeletionsApi5Envelope.ts)
 - [ContactDetails](model/contactDetails.ts)
 - [ContactDetailsApi5Envelope](model/contactDetailsApi5Envelope.ts)
 - [ContactDetailsListApi5Envelope](model/contactDetailsListApi5Envelope.ts)
 - [ContactExport](model/contactExport.ts)
 - [ContactExportApi5Envelope](model/contactExportApi5Envelope.ts)
 - [ContactExportCompressionFormat](model/contactExportCompressionFormat.ts)
 - [ContactExportFileFormat](model/contactExportFileFormat.ts)
 - [ContactExportStatus](model/contactExportStatus.ts)
 - [ContactExportStatusApi5Envelope](model/contactExportStatusApi5Envelope.ts)
 - [ContactHistoryEvent](model/contactHistoryEvent.ts)
 - [ContactHistoryEventListApi5Envelope](model/contactHistoryEventListApi5Envelope.ts)
 - [ContactHistoryEventType](model/contactHistoryEventType.ts)
 - [ContactImport](model/contactImport.ts)
 - [ContactImportApi5Envelope](model/contactImportApi5Envelope.ts)
 - [ContactImportFromUrl](model/contactImportFromUrl.ts)
 - [ContactSelectionByEmails](model/contactSelectionByEmails.ts)
 - [ContactSelectionByRule](model/contactSelectionByRule.ts)
 - [ContactSource](model/contactSource.ts)
 - [ContactStatus](model/contactStatus.ts)
 - [ContactToAdd](model/contactToAdd.ts)
 - [ContactsDeleted](model/contactsDeleted.ts)
 - [ContactsDeletedApi5Envelope](model/contactsDeletedApi5Envelope.ts)
 - [ContactsToAdd](model/contactsToAdd.ts)
 - [CreditChange](model/creditChange.ts)
 - [DomainBounces](model/domainBounces.ts)
 - [DomainCertificate](model/domainCertificate.ts)
 - [DomainCertificateStatus](model/domainCertificateStatus.ts)
 - [DomainDetails](model/domainDetails.ts)
 - [DomainDetailsApi5Envelope](model/domainDetailsApi5Envelope.ts)
 - [DomainDetailsListApi5Envelope](model/domainDetailsListApi5Envelope.ts)
 - [DomainDkimRecord](model/domainDkimRecord.ts)
 - [DomainDkimRecordApi5Envelope](model/domainDkimRecordApi5Envelope.ts)
 - [DomainDnsChecks](model/domainDnsChecks.ts)
 - [DomainRestriction](model/domainRestriction.ts)
 - [DomainRestrictionApi5Envelope](model/domainRestrictionApi5Envelope.ts)
 - [DomainToAdd](model/domainToAdd.ts)
 - [DomainToUpdate](model/domainToUpdate.ts)
 - [DomainTracking](model/domainTracking.ts)
 - [DomainTrackingStatus](model/domainTrackingStatus.ts)
 - [DomainTrackingType](model/domainTrackingType.ts)
 - [EmailBodyPart](model/emailBodyPart.ts)
 - [EmailBodyType](model/emailBodyType.ts)
 - [EmailContent](model/emailContent.ts)
 - [EmailEncoding](model/emailEncoding.ts)
 - [EmailFailureReason](model/emailFailureReason.ts)
 - [EmailHeader](model/emailHeader.ts)
 - [EmailMergeField](model/emailMergeField.ts)
 - [EmailMessage](model/emailMessage.ts)
 - [EmailMessageApi5Envelope](model/emailMessageApi5Envelope.ts)
 - [EmailMessageAttachment](model/emailMessageAttachment.ts)
 - [EmailMessageStatus](model/emailMessageStatus.ts)
 - [EmailOptions](model/emailOptions.ts)
 - [EmailPredictedVerificationStatus](model/emailPredictedVerificationStatus.ts)
 - [EmailRecipientFailure](model/emailRecipientFailure.ts)
 - [EmailSendResult](model/emailSendResult.ts)
 - [EmailSendResultApi5Envelope](model/emailSendResultApi5Envelope.ts)
 - [EmailSettings](model/emailSettings.ts)
 - [EmailSettingsChanges](model/emailSettingsChanges.ts)
 - [EmailTransactionProgress](model/emailTransactionProgress.ts)
 - [EmailTransactionRecipients](model/emailTransactionRecipients.ts)
 - [EmailTransactionStatus](model/emailTransactionStatus.ts)
 - [EmailTransactionStatusApi5Envelope](model/emailTransactionStatusApi5Envelope.ts)
 - [EmailUtm](model/emailUtm.ts)
 - [EmailVerification](model/emailVerification.ts)
 - [EmailVerificationApi5Envelope](model/emailVerificationApi5Envelope.ts)
 - [EmailVerificationListApi5Envelope](model/emailVerificationListApi5Envelope.ts)
 - [EmailVerificationStatus](model/emailVerificationStatus.ts)
 - [EmailsToSuppress](model/emailsToSuppress.ts)
 - [EventDetails](model/eventDetails.ts)
 - [EventDetailsListApi5Envelope](model/eventDetailsListApi5Envelope.ts)
 - [EventExport](model/eventExport.ts)
 - [EventExportApi5Envelope](model/eventExportApi5Envelope.ts)
 - [EventExportCompressionFormat](model/eventExportCompressionFormat.ts)
 - [EventExportFileFormat](model/eventExportFileFormat.ts)
 - [EventExportStatus](model/eventExportStatus.ts)
 - [EventExportStatusApi5Envelope](model/eventExportStatusApi5Envelope.ts)
 - [EventHorizon](model/eventHorizon.ts)
 - [EventMessageCategory](model/eventMessageCategory.ts)
 - [EventOrderBy](model/eventOrderBy.ts)
 - [EventType](model/eventType.ts)
 - [InboundAction](model/inboundAction.ts)
 - [InboundFilterType](model/inboundFilterType.ts)
 - [InboundRouteChanges](model/inboundRouteChanges.ts)
 - [InboundRouteDetails](model/inboundRouteDetails.ts)
 - [InboundRouteDetailsApi5Envelope](model/inboundRouteDetailsApi5Envelope.ts)
 - [InboundRouteDetailsListApi5Envelope](model/inboundRouteDetailsListApi5Envelope.ts)
 - [InboundRouteOrder](model/inboundRouteOrder.ts)
 - [InboundRouteToAdd](model/inboundRouteToAdd.ts)
 - [ListChanges](model/listChanges.ts)
 - [ListContactChange](model/listContactChange.ts)
 - [ListContactChanges](model/listContactChanges.ts)
 - [ListContactChangesApi5Envelope](model/listContactChangesApi5Envelope.ts)
 - [ListContactEmails](model/listContactEmails.ts)
 - [ListContactOutcome](model/listContactOutcome.ts)
 - [ListContactRule](model/listContactRule.ts)
 - [ListDetails](model/listDetails.ts)
 - [ListDetailsApi5Envelope](model/listDetailsApi5Envelope.ts)
 - [ListDetailsListApi5Envelope](model/listDetailsListApi5Envelope.ts)
 - [ListToAdd](model/listToAdd.ts)
 - [ListedTemplateScope](model/listedTemplateScope.ts)
 - [MergeFileEmail](model/mergeFileEmail.ts)
 - [MessageEvent](model/messageEvent.ts)
 - [MessageEventHistory](model/messageEventHistory.ts)
 - [MessageEventHistoryApi5Envelope](model/messageEventHistoryApi5Envelope.ts)
 - [NewApiKey](model/newApiKey.ts)
 - [NewApiKeyApi5Envelope](model/newApiKeyApi5Envelope.ts)
 - [NewSmtpCredential](model/newSmtpCredential.ts)
 - [NewSmtpCredentialApi5Envelope](model/newSmtpCredentialApi5Envelope.ts)
 - [SegmentChanges](model/segmentChanges.ts)
 - [SegmentDetails](model/segmentDetails.ts)
 - [SegmentDetailsApi5Envelope](model/segmentDetailsApi5Envelope.ts)
 - [SegmentDetailsListApi5Envelope](model/segmentDetailsListApi5Envelope.ts)
 - [SegmentToAdd](model/segmentToAdd.ts)
 - [SmtpCredentialChanges](model/smtpCredentialChanges.ts)
 - [SmtpCredentialDetails](model/smtpCredentialDetails.ts)
 - [SmtpCredentialDetailsApi5Envelope](model/smtpCredentialDetailsApi5Envelope.ts)
 - [SmtpCredentialDetailsListApi5Envelope](model/smtpCredentialDetailsListApi5Envelope.ts)
 - [SmtpCredentialToAdd](model/smtpCredentialToAdd.ts)
 - [StatisticsSummary](model/statisticsSummary.ts)
 - [StatisticsSummaryApi5Envelope](model/statisticsSummaryApi5Envelope.ts)
 - [StoredFile](model/storedFile.ts)
 - [StoredFileApi5Envelope](model/storedFileApi5Envelope.ts)
 - [StoredFileListApi5Envelope](model/storedFileListApi5Envelope.ts)
 - [SubaccountCreated](model/subaccountCreated.ts)
 - [SubaccountCreatedApi5Envelope](model/subaccountCreatedApi5Envelope.ts)
 - [SubaccountDetails](model/subaccountDetails.ts)
 - [SubaccountDetailsApi5Envelope](model/subaccountDetailsApi5Envelope.ts)
 - [SubaccountDetailsListApi5Envelope](model/subaccountDetailsListApi5Envelope.ts)
 - [SubaccountStatus](model/subaccountStatus.ts)
 - [SubaccountToAdd](model/subaccountToAdd.ts)
 - [Suppression](model/suppression.ts)
 - [SuppressionApi5Envelope](model/suppressionApi5Envelope.ts)
 - [SuppressionImport](model/suppressionImport.ts)
 - [SuppressionImportApi5Envelope](model/suppressionImportApi5Envelope.ts)
 - [SuppressionListApi5Envelope](model/suppressionListApi5Envelope.ts)
 - [SuppressionType](model/suppressionType.ts)
 - [SuppressionsAdded](model/suppressionsAdded.ts)
 - [SuppressionsAddedApi5Envelope](model/suppressionsAddedApi5Envelope.ts)
 - [SuppressionsToAdd](model/suppressionsToAdd.ts)
 - [TemplateBodyPart](model/templateBodyPart.ts)
 - [TemplateBodyType](model/templateBodyType.ts)
 - [TemplateCategoryItem](model/templateCategoryItem.ts)
 - [TemplateCategoryItemListApi5Envelope](model/templateCategoryItemListApi5Envelope.ts)
 - [TemplateDetails](model/templateDetails.ts)
 - [TemplateDetailsApi5Envelope](model/templateDetailsApi5Envelope.ts)
 - [TemplateDetailsListApi5Envelope](model/templateDetailsListApi5Envelope.ts)
 - [TemplateListCategory](model/templateListCategory.ts)
 - [TemplateScope](model/templateScope.ts)
 - [TemplateToSave](model/templateToSave.ts)
 - [TemplateType](model/templateType.ts)
 - [TransactionalEmail](model/transactionalEmail.ts)
 - [TransactionalEmailRecipients](model/transactionalEmailRecipients.ts)
 - [VerificationFile](model/verificationFile.ts)
 - [VerificationFileApi5Envelope](model/verificationFileApi5Envelope.ts)
 - [VerificationFileDownload](model/verificationFileDownload.ts)
 - [VerificationFileDownloadApi5Envelope](model/verificationFileDownloadApi5Envelope.ts)
 - [VerificationFileListApi5Envelope](model/verificationFileListApi5Envelope.ts)
 - [VerificationFileStart](model/verificationFileStart.ts)
 - [VerificationFileStartApi5Envelope](model/verificationFileStartApi5Envelope.ts)
 - [VerificationFileState](model/verificationFileState.ts)
 - [VerificationFileUpload](model/verificationFileUpload.ts)
 - [WebhookChanges](model/webhookChanges.ts)
 - [WebhookDelivery](model/webhookDelivery.ts)
 - [WebhookDetails](model/webhookDetails.ts)
 - [WebhookDetailsApi5Envelope](model/webhookDetailsApi5Envelope.ts)
 - [WebhookDetailsListApi5Envelope](model/webhookDetailsListApi5Envelope.ts)
 - [WebhookEventChanges](model/webhookEventChanges.ts)
 - [WebhookEvents](model/webhookEvents.ts)
 - [WebhookEventsToAdd](model/webhookEventsToAdd.ts)
 - [WebhookToAdd](model/webhookToAdd.ts)

</details>
<!-- END GENERATED:models -->

## Building from source

```bash
npm install
npm run build
```

`npm run build` packages the library into `dist/` with [ng-packagr](https://github.com/ng-packagr/ng-packagr). To publish, run `npm publish dist` (note the `dist` folder).

## Versioning

<!-- BEGIN GENERATED:versioning -->
The SDK follows the Elastic Email API v5. Package versions are listed on [npm](https://www.npmjs.com/package/@elasticemail/elasticemail-client-ts-angular?activeTab=versions) and release notes in [GitHub Releases](https://github.com/ElasticEmail/elasticemail-ts-angular/releases).

<details>
<summary>Build details</summary>

- API version: 5.0.0
- SDK version: 5.0.0
- Generator version: 7.27.0
- Build package: `org.openapitools.codegen.languages.TypeScriptAngularClientCodegen`

</details>
<!-- END GENERATED:versioning -->

## Contributing

<!-- BEGIN GENERATED:contributing -->
Contributions are welcome! Most of this SDK is generated from the Elastic Email OpenAPI specification, so please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request.

- 🐛 [Report a bug](https://github.com/ElasticEmail/elasticemail-ts-angular/issues/new?template=bug_report.md)
- 💡 [Request a feature](https://github.com/ElasticEmail/elasticemail-ts-angular/issues/new?template=feature_request.md)
- 🔒 [Report a security issue](SECURITY.md)

This project follows the [Contributor Covenant Code of Conduct](CODE_OF_CONDUCT.md).
<!-- END GENERATED:contributing -->

## Support

<!-- BEGIN GENERATED:support -->
> [!IMPORTANT]
> The fastest way to get help is the **chat widget on [elasticemail.com](https://elasticemail.com)**. Our support team can help with your account, sending, deliverability and API questions.

- 💬 [Chat with support on elasticemail.com](https://elasticemail.com) (preferred)
- 📚 [API documentation](https://docs.elasticemail.com/docs/api-reference/v5)
- 🧪 [Examples repository](https://github.com/ElasticEmail/elasticemail-examples)
- 🐛 [GitHub issues](https://github.com/ElasticEmail/elasticemail-ts-angular/issues), for bugs in this SDK only
<!-- END GENERATED:support -->

## License

<!-- BEGIN GENERATED:license -->
Released under the [MIT License](LICENSE). Copyright © 2021–2026 Elastic Email.
<!-- END GENERATED:license -->
