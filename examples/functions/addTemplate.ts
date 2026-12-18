/*
 * Add template
 * Creates an email template with an HTML and a plain-text body.
 * TemplateScope: Personal or Global.
 *
 * Required access level: ModifyTemplates
 *
 * Server-side only (Angular SSR or Node). The API key comes from ELASTICEMAIL_API_KEY
 * through the Configuration provider described in examples/README.md.
 */
import { inject } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import {
  TemplateBodyType,
  TemplateScope,
  TemplatesService,
  TemplateToSave,
} from '@elasticemail/elasticemail-client-ts-angular';

export async function addTemplate(): Promise<void> {
  const templates = inject(TemplatesService);

  const template: TemplateToSave = {
    Name: 'My new template',
    Subject: 'Default subject',
    Body: [
      { ContentType: TemplateBodyType.Html, Content: '<p>My template</p>', Charset: 'utf-8' },
      { ContentType: TemplateBodyType.PlainText, Content: 'My template', Charset: 'utf-8' },
    ],
    TemplateScope: TemplateScope.Personal,
  };

  try {
    const created = await firstValueFrom(templates.templatesPost(template));
    console.log(created.data);
  } catch (error) {
    if (error instanceof HttpErrorResponse) {
      console.error(`Elastic Email API error ${error.status}: ${error.error?.code}`);
    } else {
      throw error;
    }
  }
}
