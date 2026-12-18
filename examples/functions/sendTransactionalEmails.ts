/*
 * Send transactional emails
 * Sends one transactional email (up to 50 recipients) with an HTML and a plain-text body.
 * An Idempotency-Key makes a retry of this send safe: it can't deliver the email twice.
 *
 * Required access level: SendHttp
 *
 * Server-side only (Angular SSR or Node). The API key comes from ELASTICEMAIL_API_KEY
 * through the Configuration provider described in examples/README.md.
 */
import { inject } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import {
  EmailBodyType,
  EmailsService,
  TransactionalEmail,
} from '@elasticemail/elasticemail-client-ts-angular';

export async function sendTransactionalEmails(): Promise<void> {
  // README:BEGIN quickstart
  const emails = inject(EmailsService);

  const message: TransactionalEmail = {
    Recipients: {
      To: ['johnsmith@domain.com'],
    },
    Content: {
      From: 'myemail@domain.com',
      ReplyTo: 'myemail@domain.com',
      Subject: 'Example transactional email',
      Body: [
        { ContentType: EmailBodyType.Html, Content: '<strong>Mail content.</strong>', Charset: 'utf-8' },
        { ContentType: EmailBodyType.PlainText, Content: 'Mail content.', Charset: 'utf-8' },
      ],
    },
  };

  // One key per send. Reuse it only to retry this same send with the same body.
  const idempotencyKey = crypto.randomUUID();

  try {
    const result = await firstValueFrom(emails.emailsTransactionalPost(message, idempotencyKey));
    console.log(`Email sent. TransactionID: ${result.data.TransactionId}`);
    console.log(`Idempotency-Key: ${idempotencyKey}`);
  } catch (error) {
    if (error instanceof HttpErrorResponse) {
      console.error(`Elastic Email API error ${error.status}: ${error.error?.code}`);
    } else {
      throw error;
    }
  }
  // README:END quickstart
}
