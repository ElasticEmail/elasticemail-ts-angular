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
