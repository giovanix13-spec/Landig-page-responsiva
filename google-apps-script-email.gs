/**
 * Giovani Almeida — Envio Automático de Apresentação + Captura de Leads no Google Sheets
 *
 * Como implantar:
 * 1. Crie uma planilha no Google Sheets e abra: Extensões > Apps Script.
 * 2. Apague o código padrão, cole todo este arquivo e clique em Salvar.
 * 3. Clique em Implantar > Nova implantação > Tipo: App da Web.
 *    - Executar como: Eu (sua conta Gmail)
 *    - Quem pode acessar: Qualquer pessoa
 * 4. Autorize as permissões e copie a URL gerada terminada em /exec.
 */

const SHEET_NAME = 'Leads Apresentacao';
const PRESENTATION_URL = 'https://giovanialmeida.store/apresentacao.html';
const CASES_URL = 'https://giovanialmeida.store/cases.html';
const PUBLIC_CONTACT_EMAIL = 'contato@giovanialmeida.com';
const WHATSAPP_DISPLAY = '+55 (11) 96489-4096';

function jsonOutput(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}

function escapeHtml(value) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function parsePayload(e) {
  if (e && e.postData && e.postData.contents) {
    try {
      return JSON.parse(e.postData.contents);
    } catch (_) {
      // Continua para fallback via e.parameter
    }
  }
  return (e && e.parameter) ? e.parameter : {};
}

function doGet() {
  return jsonOutput({
    ok: true,
    service: 'giovani-apresentacao-mailer'
  });
}

function doPost(e) {
  try {
    const raw = parsePayload(e);
    const name = String(raw.name || '').trim();
    const email = String(raw.email || '').trim();
    const company = String(raw.company || '').trim();
    const reason = String(raw.reason || '').trim();
    const docName = String(raw.document || 'Apresentação Executiva — Direção de Arte').trim();
    const origin = String(raw.origin || '').trim();
    const timestamp = String(
      raw.timestamp || Utilities.formatDate(new Date(), 'America/Sao_Paulo', 'dd/MM/yyyy HH:mm:ss')
    ).trim();

    if (!name || !email || !company || !reason) {
      return jsonOutput({
        ok: false,
        message: 'Dados obrigatórios ausentes.'
      });
    }

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    if (!ss) {
      return jsonOutput({
        ok: false,
        message: 'Planilha ativa não encontrada. Vincule este script a um Google Sheets.'
      });
    }

    let sheet = ss.getSheetByName(SHEET_NAME);
    if (!sheet) {
      sheet = ss.insertSheet(SHEET_NAME);
    }

    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        'Data/Hora',
        'Nome',
        'E-mail',
        'Empresa',
        'Finalidade',
        'Material',
        'Página de Origem'
      ]);
      sheet.getRange(1, 1, 1, 7).setFontWeight('bold');
    }

    sheet.appendRow([
      timestamp,
      name,
      email,
      company,
      reason,
      docName,
      origin
    ]);

    const plainRecruiterBody =
      `Olá ${name},\n\n` +
      `Obrigado pelo interesse em conhecer meu trabalho em Direção de Arte e Coordenação Criativa.\n\n` +
      `Segue o acesso direto ao material solicitado (${docName}):\n` +
      `• Apresentação Executiva (com opção de Salvar em PDF): ${PRESENTATION_URL}\n` +
      `• Estudos de Caso: ${CASES_URL}\n\n` +
      `Fico à disposição para conversarmos.\n\n` +
      `Giovani Almeida\n` +
      `Diretor de Arte & Coordenador Criativo\n` +
      `WhatsApp: ${WHATSAPP_DISPLAY} | ${PUBLIC_CONTACT_EMAIL}`;

    const htmlRecruiterBody =
      `<div style="font-family: -apple-system, BlinkMacSystemFont, 'Helvetica Neue', Arial, sans-serif; background:#F5F5F7; padding:32px 16px; color:#111113;">` +
      `<div style="max-width:560px; margin:0 auto; background:#FFFFFF; border:1px solid #E5E5EA; border-radius:20px; padding:32px;">` +
      `<p style="margin:0 0 8px 0; font-size:11px; font-weight:700; letter-spacing:0.08em; text-transform:uppercase; color:#0066CC;">Giovani Almeida · Direção de Arte</p>` +
      `<h1 style="margin:0 0 16px 0; font-size:22px; line-height:1.25; color:#111113;">Sua Apresentação Executiva está pronta</h1>` +
      `<p style="margin:0 0 14px 0; font-size:15px; line-height:1.6; color:#3A3A3C;">Olá <strong>${escapeHtml(name)}</strong>,</p>` +
      `<p style="margin:0 0 20px 0; font-size:15px; line-height:1.6; color:#3A3A3C;">Obrigado pelo contato pela <strong>${escapeHtml(company)}</strong>. Segue o link direto para visualizar a <strong>${escapeHtml(docName)}</strong> (com botão interno para salvar ou imprimir em PDF):</p>` +
      `<div style="margin:0 0 22px 0;">` +
      `<a href="${PRESENTATION_URL}" style="display:inline-block; background:#0066CC; color:#FFFFFF; text-decoration:none; font-weight:600; font-size:14px; padding:12px 22px; border-radius:999px;">Abrir Apresentação Executiva →</a>` +
      `</div>` +
      `<p style="margin:0 0 20px 0; font-size:14px; line-height:1.6; color:#3A3A3C;">Você também pode explorar os estudos de caso detalhados em <a href="${CASES_URL}" style="color:#0066CC; text-decoration:underline;">${CASES_URL}</a>.</p>` +
      `<hr style="border:none; border-top:1px solid #E5E5EA; margin:22px 0;">` +
      `<p style="margin:0; font-size:13px; line-height:1.55; color:#515154;">` +
      `<strong style="color:#111113;">Giovani Almeida</strong> · Diretor de Arte &amp; Coordenador Criativo<br>` +
      `WhatsApp: ${WHATSAPP_DISPLAY} · E-mail: ${PUBLIC_CONTACT_EMAIL}` +
      `</p>` +
      `</div>` +
      `</div>`;

    MailApp.sendEmail({
      to: email,
      replyTo: PUBLIC_CONTACT_EMAIL,
      subject: `Apresentação Executiva — Giovani Almeida (${docName})`,
      body: plainRecruiterBody,
      htmlBody: htmlRecruiterBody
    });

    const ownerEmail = Session.getEffectiveUser().getEmail();
    if (ownerEmail) {
      const ownerBody =
        `Novo acesso solicitado à Apresentação:\n\n` +
        `• Nome: ${name}\n` +
        `• E-mail: ${email}\n` +
        `• Empresa / Agência: ${company}\n` +
        `• Finalidade: ${reason}\n` +
        `• Material: ${docName}\n` +
        `• Página de Origem: ${origin || 'N/A'}\n` +
        `• Data/Hora: ${timestamp}\n`;

      MailApp.sendEmail({
        to: ownerEmail,
        replyTo: email,
        subject: `Novo acesso solicitado à Apresentação — ${company || name}`,
        body: ownerBody
      });
    }

    return jsonOutput({
      ok: true,
      message: 'Enviado com sucesso.'
    });
  } catch (err) {
    return jsonOutput({
      ok: false,
      message: String(err)
    });
  }
}
