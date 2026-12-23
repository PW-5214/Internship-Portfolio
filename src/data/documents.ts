/**
 * Centralized Documents Configuration
 * -----------------------------------
 * Add your authorized PDF URLs (for example '/documents/offer-letter.pdf'
 * or a restricted link) to `fileUrl` below.
 *
 * - When `fileUrl` is provided, the UI automatically displays "Available"
 *   and enables viewing and downloading.
 * - When `fileUrl` is empty, the UI shows the pending/unavailable state
 *   and disables unavailable actions so no broken buttons appear.
 */

export interface DocumentRecord {
  id: 'offer-letter' | 'completion-certificate';
  title: string;
  organization: string;
  fileUrl: string;
  status: string;
  isRestricted?: boolean;
}

export const documents: DocumentRecord[] = [
  {
    id: 'offer-letter',
    title: 'Internship Offer Letter',
    organization: 'RS’s Two Registers (OPC) Pvt. Ltd.',
    fileUrl: '/documents/PNW%20offer%20letter.pdf',
    status: 'Available',
    isRestricted: false,
  },
  {
    id: 'completion-certificate',
    title: 'Internship Completion Certificate',
    organization: 'RS’s Two Registers (OPC) Pvt. Ltd.',
    fileUrl: '',
    status: 'Pending',
    isRestricted: false,
  },
];
