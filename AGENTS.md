# AI-assisted development guidelines

## Development workflow

- Create a separate branch for every change. Never push directly to `main` or bypass branch protection.
- Keep changes focused on the request and use descriptive commit messages.
- Run the production build and relevant functional tests before opening a pull request.
- Leave merging to the owner after their manual review and approval.

## Privacy and security

- Use the owner’s GitHub `noreply` identity for commits. Never expose passwords, API keys, access tokens, session cookies, private email addresses, or other authentication credentials.
- Never upload private attachments, chat histories, backups, confidential employer documents, or unapproved personal information.
- Before every push, scan for secrets and review both the source and generated website for unintended data exposure.
- Remove sensitive information from the underlying source and generated output. Hiding it in the interface is insufficient.
- Never restore the legacy ZIP archive or previously removed career notes.

## Copyright and licensing

- Verify usage and redistribution rights before adding any third-party asset. Preserve required font and dependency licence notices.
- Add company, university, or international organisation logos only with the owner’s explicit approval and appropriate permission.
- Maintain the personal website disclaimer.

## Website design

- Preserve the editorial design, Manrope typography, and colour palette unless the owner requests changes.
- Ensure layouts work on desktop and mobile. Preserve content and functionality unless the requested task requires changes.

## Deployment and recovery

- Deploy production only through the approved `main` branch workflow.
- Never force-push or rewrite Git history without explicit approval. Use only verified, privacy-clean versions for rollback.
- Keep the old archive private permanently.
- Report changes, test results, limitations, and remaining risks.
