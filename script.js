/* =========================================================================
   GIOVANI ALMEIDA — JAVASCRIPT 2027
   Interações Sensoriais • Padrão Apple Clean • Modais & Scroll Storytelling
   ========================================================================= */

document.addEventListener('DOMContentLoaded', () => {
    // -------------------------------------------------------------
    // 1. Constantes & WhatsApp Integration
    // -------------------------------------------------------------
    const PHONE_NUMBER = "5511964894096";

    const WHATSAPP_MESSAGES = {
        design: "Olá Giovani! Vim pelo seu portfólio e gostaria de orçar um projeto de Design (Branding / UI / Embalagem).",
        marketing: "Olá Giovani! Vim pelo seu portfólio e gostaria de conversar sobre consultoria e estratégia de Marketing.",
        consultoria: "Olá Giovani! Gostaria de conversar sobre Consultoria Estratégica (Diagnóstico de Marca, Gestão de Riscos e Novas Oportunidades).",
        fixo: "Olá Giovani! Gostei do seu portfólio e gostaria de saber mais para te contratar para uma posição estratégica em minha empresa."
    };

    const sendToWhatsApp = (serviceKey) => {
        const text = encodeURIComponent(WHATSAPP_MESSAGES[serviceKey] || WHATSAPP_MESSAGES.design);
        const url = `https://wa.me/${PHONE_NUMBER}?text=${text}`;
        window.open(url, '_blank', 'noopener,noreferrer');
    };

    // -------------------------------------------------------------
    // 2. Modais: WhatsApp (Contato Direto) & Área do Cliente
    // -------------------------------------------------------------
    const whatsappModal = document.getElementById('whatsapp-modal');
    const closeWhatsAppModalBtn = document.getElementById('close-whatsapp-modal');
    const floatingWhatsAppBtn = document.getElementById('floating-whatsapp-cta');
    const openContactModalBtn = document.getElementById('open-contact-modal-btn');
    const openWhatsAppModalHub = document.getElementById('open-whatsapp-modal-hub');
    const modalOptCards = document.querySelectorAll('.modal-opt-card');
    const modalTabBtns = document.querySelectorAll('.modal-tab-btn');
    const modalTabPanes = document.querySelectorAll('.modal-tab-pane');

    const clientModal = document.getElementById('client-area-modal');
    const closeClientModalBtn = document.getElementById('close-client-modal');
    const clientLoginLinks = document.querySelectorAll('.client-login-link');

    // Abre modal de WhatsApp
    const openWhatsAppModal = () => {
        if (whatsappModal) {
            whatsappModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    };

    const closeWhatsAppModal = () => {
        if (whatsappModal) {
            whatsappModal.classList.remove('active');
            document.body.style.overflow = '';
        }
    };

    // Abre modal de Área do Cliente
    const openClientModal = () => {
        if (clientModal) {
            clientModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    };

    const closeClientModal = () => {
        if (clientModal) {
            clientModal.classList.remove('active');
            document.body.style.overflow = '';
        }
    };

    const heroWhatsAppBtn = document.getElementById('hero-whatsapp-btn');

    window.sendToWhatsAppService = (serviceKey) => {
        sendToWhatsApp(serviceKey);
    };

    // Eventos WhatsApp Modal
    if (floatingWhatsAppBtn) floatingWhatsAppBtn.addEventListener('click', openWhatsAppModal);
    if (openContactModalBtn) openContactModalBtn.addEventListener('click', openWhatsAppModal);
    if (heroWhatsAppBtn) heroWhatsAppBtn.addEventListener('click', openWhatsAppModal);
    if (openWhatsAppModalHub) openWhatsAppModalHub.addEventListener('click', openWhatsAppModal);
    if (closeWhatsAppModalBtn) closeWhatsAppModalBtn.addEventListener('click', closeWhatsAppModal);

    if (whatsappModal) {
        whatsappModal.addEventListener('click', (e) => {
            if (e.target === whatsappModal) closeWhatsAppModal();
        });
    }

    // Troca de Abas no Modal WhatsApp
    modalTabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetTab = btn.getAttribute('data-tab');
            modalTabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            modalTabPanes.forEach(pane => {
                pane.classList.remove('active');
                if (pane.id === `pane-${targetTab}`) {
                    pane.classList.add('active');
                }
            });
        });
    });

    // Clique nas opções direciona para o WhatsApp
    modalOptCards.forEach(card => {
        card.addEventListener('click', () => {
            const serviceKey = card.getAttribute('data-service');
            sendToWhatsApp(serviceKey);
            closeWhatsAppModal();
        });
    });

    // Eventos Área do Cliente
    clientLoginLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            openClientModal();
        });
    });

    if (closeClientModalBtn) closeClientModalBtn.addEventListener('click', closeClientModal);
    if (clientModal) {
        clientModal.addEventListener('click', (e) => {
            if (e.target === clientModal) closeClientModal();
        });
    }

    // Submissão do formulário Área do Cliente (quando sem onsubmit inline)
    const clientAccessForm = document.getElementById('clientAccessForm');
    if (clientAccessForm && !clientAccessForm.hasAttribute('onsubmit')) {
        clientAccessForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('clientName')?.value.trim() || '';
            const email = document.getElementById('clientEmail')?.value.trim() || '';
            const company = document.getElementById('clientCompany')?.value.trim() || '';
            const msg = document.getElementById('clientMessage')?.value.trim() || '';
            const submitBtn = document.getElementById('clientSubmitBtn');

            const whatsappBody = `Olá Giovani! Gostaria de solicitar acesso à *Área do Cliente*.\n\n` +
                `• *Nome:* ${name}\n` +
                `• *Empresa:* ${company}\n` +
                `• *E-mail:* ${email}` +
                (msg ? `\n• *Mensagem:* ${msg}` : '');

            const url = `https://wa.me/${PHONE_NUMBER}?text=${encodeURIComponent(whatsappBody)}`;
            window.open(url, '_blank', 'noopener,noreferrer');

            if (submitBtn) {
                const originalHtml = submitBtn.innerHTML;
                submitBtn.innerHTML = '<i class="ph ph-check-circle"></i> Solicitação enviada';
                submitBtn.disabled = true;
                setTimeout(() => {
                    submitBtn.innerHTML = originalHtml;
                    submitBtn.disabled = false;
                }, 2500);
            }

            setTimeout(() => {
                closeClientModal();
                clientAccessForm.reset();
            }, 600);
        });
    }

    // Fechar com tecla ESC
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeWhatsAppModal();
            closeClientModal();
            closeAuthModal();
        }
    });

    // -------------------------------------------------------------
    // 2.5 Modal de Autorização de Download (Currículo & Apresentação)
    // -------------------------------------------------------------
    const authDownloadModal = document.getElementById('auth-download-modal');
    const closeAuthModalBtn = document.getElementById('close-auth-modal');
    const requestedDocNameEl = document.getElementById('requested-doc-name');
    const authDownloadForm = document.getElementById('authDownloadForm');
    const vipPassInput = document.getElementById('vipPassInput');
    const btnUnlockVip = document.getElementById('btnUnlockVip');
    const vipFeedback = document.getElementById('vipFeedback');

    let currentRequestedDoc = "Apresentação Executiva";

    const getRootPrefix = () => (window.location.pathname.includes('/sobre/') ? '../' : '');

    const getAuthFeedbackEl = () => {
        let el = document.getElementById('authFeedback');
        if (!el && authDownloadForm) {
            el = document.createElement('div');
            el.id = 'authFeedback';
            el.style.marginTop = '12px';
            el.style.fontSize = '0.85rem';
            authDownloadForm.insertAdjacentElement('afterend', el);
        }
        return el;
    };

    const createFallbackActions = (name, email, company, reason) => {
        const actions = document.createElement('div');
        actions.style.cssText = 'display: flex; flex-wrap: wrap; gap: 10px; margin-top: 8px;';

        const fallbackText = `Olá Giovani! Sou ${name} (${company} - ${email}) e solicitei acesso à ${currentRequestedDoc} (${reason}).`;
        const waFallback = document.createElement('a');
        waFallback.href = `https://wa.me/${PHONE_NUMBER}?text=${encodeURIComponent(fallbackText)}`;
        waFallback.target = '_blank';
        waFallback.rel = 'noopener noreferrer';
        waFallback.style.cssText = 'display: inline-block; font-weight: 700; color: inherit; text-decoration: underline;';
        waFallback.textContent = 'Receber pelo WhatsApp →';

        const mailSubject = `Solicitação de Apresentação — ${company || name}`;
        const mailBody = `Olá Giovani,\n\nGostaria de receber a ${currentRequestedDoc}.\n\nNome: ${name}\nE-mail: ${email}\nEmpresa: ${company}\nFinalidade: ${reason}`;
        const mailFallback = document.createElement('a');
        mailFallback.href = `mailto:contato@giovanialmeida.com?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(mailBody)}`;
        mailFallback.style.cssText = 'display: inline-block; font-weight: 700; color: inherit; text-decoration: underline;';
        mailFallback.textContent = 'Solicitar via E-mail →';

        actions.appendChild(waFallback);
        actions.appendChild(mailFallback);
        return actions;
    };

    const openAuthModal = (docName) => {
        currentRequestedDoc = docName || "Apresentação Executiva";
        if (requestedDocNameEl) requestedDocNameEl.textContent = currentRequestedDoc;
        const authFeedback = document.getElementById('authFeedback');
        if (authFeedback) authFeedback.replaceChildren();
        if (vipFeedback) {
            vipFeedback.textContent = '';
            vipFeedback.style.color = '#FF453A';
        }
        if (vipPassInput) vipPassInput.value = '';
        if (whatsappModal) whatsappModal.classList.remove('active');
        if (authDownloadModal) {
            authDownloadModal.classList.add('active');
            document.body.style.overflow = 'hidden';
            setTimeout(() => {
                document.getElementById('authName')?.focus();
            }, 120);
        }
    };

    const closeAuthModal = () => {
        if (authDownloadModal) {
            authDownloadModal.classList.remove('active');
            document.body.style.overflow = '';
        }
    };

    document.addEventListener('click', (e) => {
        const trigger = e.target.closest('.btn-request-doc');
        if (!trigger) return;
        e.preventDefault();
        const docName = trigger.getAttribute('data-document') || "Apresentação Executiva";
        openAuthModal(docName);
    });

    if (closeAuthModalBtn) closeAuthModalBtn.addEventListener('click', closeAuthModal);
    if (authDownloadModal) {
        authDownloadModal.addEventListener('click', (e) => {
            if (e.target === authDownloadModal) closeAuthModal();
        });
    }

    // Submissão com envio automático ao e-mail do recrutador + captura de lead
    if (authDownloadForm) {
        authDownloadForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const nameInput = document.getElementById('authName');
            const emailInput = document.getElementById('authEmail');
            const companyInput = document.getElementById('authCompany');
            const reasonInput = document.getElementById('authReason');

            const name = nameInput?.value.trim() || '';
            const email = emailInput?.value.trim() || '';
            const company = companyInput?.value.trim() || '';
            const reason = reasonInput?.value.trim() || '';
            const submitBtn = authDownloadForm.querySelector('button[type="submit"]');
            const feedbackEl = getAuthFeedbackEl();
            const originalBtnHtml = submitBtn ? submitBtn.innerHTML : '';
            const basePrefix = getRootPrefix();

            if (!name || !email || !company || !reason) {
                if (feedbackEl) {
                    const warnBox = document.createElement('div');
                    warnBox.style.cssText = 'padding: 12px 14px; border-radius: 12px; background: rgba(245, 158, 11, 0.12); border: 1px solid rgba(245, 158, 11, 0.35); color: #92400E; text-align: left; font-size: 0.8125rem; line-height: 1.45;';
                    warnBox.textContent = 'Preencha todos os campos obrigatórios antes de solicitar o envio.';
                    feedbackEl.replaceChildren(warnBox);
                }
                const firstMissing = [nameInput, emailInput, companyInput, reasonInput].find(el => el && !el.value.trim());
                firstMissing?.focus();
                return;
            }

            if (window.location.protocol === 'file:') {
                if (feedbackEl) {
                    const localBox = document.createElement('div');
                    localBox.style.cssText = 'padding: 14px 16px; border-radius: 14px; background: rgba(245, 158, 11, 0.12); border: 1px solid rgba(245, 158, 11, 0.35); color: #92400E; text-align: left; font-size: 0.8125rem; line-height: 1.5;';

                    const msg = document.createElement('p');
                    msg.style.cssText = 'margin: 0 0 10px 0;';
                    msg.textContent = 'O envio automático por e-mail funciona apenas no site publicado (https://giovanialmeida.store), pois navegadores bloqueiam formulários externos via arquivo local (file://).';

                    const openLocal = document.createElement('a');
                    openLocal.href = `${basePrefix}apresentacao.html`;
                    openLocal.target = '_blank';
                    openLocal.rel = 'noopener noreferrer';
                    openLocal.className = 'btn btn-primary w-full';
                    openLocal.style.cssText = 'display: inline-flex; width: 100%; justify-content: center; align-items: center; gap: 6px; padding: 10px 16px; border-radius: 999px; text-decoration: none; font-size: 0.85rem; margin-bottom: 6px;';
                    openLocal.textContent = 'Abrir Apresentação Localmente →';

                    localBox.appendChild(msg);
                    localBox.appendChild(openLocal);
                    localBox.appendChild(createFallbackActions(name, email, company, reason));
                    feedbackEl.replaceChildren(localBox);
                }
                return;
            }

            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.innerHTML = '<i class="ph ph-spinner"></i><span>Enviando para o seu e-mail...</span>';
            }
            if (feedbackEl) feedbackEl.replaceChildren();

            const autoresponseMsg =
                `Olá ${name},\n\n` +
                `Obrigado pelo interesse em conhecer meu trabalho em Direção de Arte e Coordenação Criativa.\n\n` +
                `Segue o acesso direto à Apresentação Executiva e aos Estudos de Caso:\n` +
                `• Apresentação Executiva (com opção de Salvar em PDF): https://giovanialmeida.store/apresentacao.html\n` +
                `• Cases Estratégicos: https://giovanialmeida.store/cases.html\n\n` +
                `Fico à disposição para conversarmos.\n\n` +
                `Giovani Almeida\n` +
                `Diretor de Arte & Coordenador Criativo\n` +
                `WhatsApp: +55 (11) 96489-4096 | contato@giovanialmeida.com`;

            try {
                const res = await fetch('https://formsubmit.co/ajax/contato@giovanialmeida.com', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    },
                    body: JSON.stringify({
                        name,
                        email,
                        Empresa: company,
                        Finalidade: reason,
                        Material_Solicitado: currentRequestedDoc,
                        Pagina_Origem: window.location.href,
                        Data_Hora: new Date().toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo' }),
                        _subject: `Novo acesso solicitado à Apresentação — ${company || name}`,
                        _template: 'table',
                        _captcha: 'false',
                        _autoresponse: autoresponseMsg
                    })
                });

                const data = await res.json().catch(() => ({}));
                const serverMsg = String(data.message || '');

                if (res.ok && (data.success === true || data.success === 'true')) {
                    if (typeof gtag === 'function') {
                        gtag('event', 'presentation_lead', {
                            company,
                            reason,
                            document_name: currentRequestedDoc
                        });
                    }

                    if (feedbackEl) {
                        const box = document.createElement('div');
                        box.style.cssText = 'padding: 14px 16px; border-radius: 14px; background: rgba(48, 209, 88, 0.12); border: 1px solid rgba(48, 209, 88, 0.35); color: #166534; text-align: left; line-height: 1.5;';

                        const title = document.createElement('strong');
                        title.style.display = 'block';
                        title.style.marginBottom = '4px';
                        title.textContent = `Apresentação enviada para ${email}`;

                        const desc = document.createElement('span');
                        desc.style.display = 'block';
                        desc.style.fontSize = '0.8125rem';
                        desc.style.marginBottom = '10px';
                        desc.textContent = 'Confira sua caixa de entrada ou spam. Você também pode abrir agora:';

                        const openLink = document.createElement('a');
                        openLink.href = `${basePrefix}apresentacao.html`;
                        openLink.target = '_blank';
                        openLink.rel = 'noopener noreferrer';
                        openLink.className = 'btn btn-primary w-full';
                        openLink.style.cssText = 'display: inline-flex; width: 100%; justify-content: center; align-items: center; gap: 6px; padding: 10px 16px; border-radius: 999px; text-decoration: none; font-size: 0.85rem;';
                        openLink.textContent = 'Abrir Apresentação Executiva →';

                        box.appendChild(title);
                        box.appendChild(desc);
                        box.appendChild(openLink);
                        feedbackEl.appendChild(box);
                    }

                    authDownloadForm.reset();
                } else if (serverMsg.toLowerCase().includes('activat')) {
                    if (feedbackEl) {
                        const actBox = document.createElement('div');
                        actBox.style.cssText = 'padding: 14px 16px; border-radius: 14px; background: rgba(245, 158, 11, 0.12); border: 1px solid rgba(245, 158, 11, 0.35); color: #92400E; text-align: left; font-size: 0.8125rem; line-height: 1.5;';

                        const actTitle = document.createElement('strong');
                        actTitle.style.cssText = 'display: block; margin-bottom: 4px;';
                        actTitle.textContent = 'Ativação inicial pendente no serviço de e-mail';

                        const actDesc = document.createElement('span');
                        actDesc.style.cssText = 'display: block;';
                        actDesc.textContent = 'O serviço acabou de enviar um link de ativação única para contato@giovanialmeida.com. Assim que o proprietário confirmar uma única vez, os próximos envios serão automáticos. Enquanto isso, solicite por aqui:';

                        actBox.appendChild(actTitle);
                        actBox.appendChild(actDesc);
                        actBox.appendChild(createFallbackActions(name, email, company, reason));
                        feedbackEl.appendChild(actBox);
                    }
                } else {
                    throw new Error(serverMsg || 'Falha ao enviar solicitação.');
                }
            } catch (err) {
                if (feedbackEl) {
                    const errBox = document.createElement('div');
                    errBox.style.cssText = 'padding: 12px 14px; border-radius: 12px; background: rgba(255, 69, 58, 0.1); border: 1px solid rgba(255, 69, 58, 0.3); color: #991B1B; text-align: left; font-size: 0.8125rem; line-height: 1.45;';
                    errBox.textContent = 'Não foi possível concluir o envio automático agora. Você pode solicitar diretamente pelos canais abaixo:';
                    errBox.appendChild(createFallbackActions(name, email, company, reason));
                    feedbackEl.appendChild(errBox);
                }
            } finally {
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalBtnHtml;
                }
            }
        });
    }

    // Desbloqueio com Código VIP
    const triggerFileDownload = (docName) => {
        const basePrefix = getRootPrefix();
        if (docName.toLowerCase().includes('apresenta')) {
            window.open(`${basePrefix}apresentacao.html`, '_blank', 'noopener,noreferrer');
            return;
        }
        const link = document.createElement('a');
        link.href = `${basePrefix}curriculo-giovani-almeida.pdf.pdf`;
        link.download = 'curriculo-giovani-almeida.pdf';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    if (btnUnlockVip && vipPassInput) {
        btnUnlockVip.addEventListener('click', () => {
            const enteredCode = vipPassInput.value.trim().toUpperCase();
            if (enteredCode === 'GIOVANI2027' || enteredCode === 'VIP2027' || enteredCode === 'ALMEIDA2027') {
                if (vipFeedback) {
                    vipFeedback.textContent = '✓ Código VIP aprovado! Iniciando download...';
                    vipFeedback.style.color = '#30D158';
                }
                setTimeout(() => {
                    triggerFileDownload(currentRequestedDoc);
                    closeAuthModal();
                }, 1000);
            } else {
                if (vipFeedback) {
                    vipFeedback.textContent = 'Código incorreto. Solicite autorização pelo botão acima.';
                    vipFeedback.style.color = '#FF453A';
                }
            }
        });
    }

    // -------------------------------------------------------------
    // 3. Botão Copiar E-mail com Feedback Rápido
    // -------------------------------------------------------------
    const copyEmailBtn = document.getElementById('btn-copy-email');
    if (copyEmailBtn) {
        const showCopiedTooltip = () => {
            const tooltip = copyEmailBtn.querySelector('.copy-tooltip');
            if (tooltip) {
                const originalText = tooltip.textContent;
                tooltip.textContent = 'Copiado!';
                setTimeout(() => {
                    tooltip.textContent = originalText;
                }, 2000);
            }
        };

        const legacyCopy = (text) => {
            const textarea = document.createElement('textarea');
            textarea.value = text;
            textarea.setAttribute('readonly', '');
            textarea.style.cssText = 'position: fixed; top: -9999px; left: -9999px; opacity: 0;';
            document.body.appendChild(textarea);
            textarea.select();
            let copied = false;
            try {
                copied = document.execCommand('copy');
            } catch (_) {
                copied = false;
            }
            document.body.removeChild(textarea);
            return copied;
        };

        copyEmailBtn.addEventListener('click', () => {
            const emailAddress = 'contato@giovanialmeida.com';
            if (navigator.clipboard && window.isSecureContext) {
                navigator.clipboard.writeText(emailAddress)
                    .then(showCopiedTooltip)
                    .catch(() => {
                        if (legacyCopy(emailAddress)) {
                            showCopiedTooltip();
                        } else {
                            window.location.href = `mailto:${emailAddress}`;
                        }
                    });
                return;
            }

            if (legacyCopy(emailAddress)) {
                showCopiedTooltip();
            } else {
                window.location.href = `mailto:${emailAddress}`;
            }
        });
    }

    // -------------------------------------------------------------
    // 4. Menu Mobile Overlay
    // -------------------------------------------------------------
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const closeMenuBtn = document.querySelector('.close-menu-btn');
    const mobileOverlay = document.querySelector('.mobile-menu-overlay');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    const toggleMobileMenu = () => {
        if (mobileOverlay) {
            mobileOverlay.classList.toggle('active');
            document.body.style.overflow = mobileOverlay.classList.contains('active') ? 'hidden' : '';
        }
    };

    if (mobileMenuBtn) mobileMenuBtn.addEventListener('click', toggleMobileMenu);
    if (closeMenuBtn) closeMenuBtn.addEventListener('click', toggleMobileMenu);
    mobileLinks.forEach(l => l.addEventListener('click', toggleMobileMenu));

    // -------------------------------------------------------------
    // 5. Hero Fullscreen: Reprodução e Roll Animation
    // -------------------------------------------------------------
    const heroVideo = document.getElementById('heroVideo');
    const heroContent = document.querySelector('.hero-content-overlay');
    const scrollIndicator = document.querySelector('.hero-scroll-indicator');
    const appleNav = document.querySelector('.apple-nav-header');

    if (heroVideo) {
        heroVideo.muted = true;
        heroVideo.playsInline = true;
        heroVideo.loop = true;

        const attemptPlay = () => {
            const playPromise = heroVideo.play();
            if (playPromise !== undefined) {
                playPromise.catch(() => {
                    const onUserAction = () => {
                        heroVideo.play().catch(() => {});
                        ['scroll', 'touchstart', 'click', 'mousemove'].forEach(evt => {
                            window.removeEventListener(evt, onUserAction);
                        });
                    };
                    ['scroll', 'touchstart', 'click', 'mousemove'].forEach(evt => {
                        window.addEventListener(evt, onUserAction, { passive: true, once: true });
                    });
                });
            }
        };
        attemptPlay();
    }

    // -------------------------------------------------------------
    // 6. Scroll Storytelling (Roll Parallax com Fidelidade FHD)
    // -------------------------------------------------------------
    let isTicking = false;

    const onScrollUpdate = () => {
        const scrollY = window.scrollY;
        const vh = window.innerHeight;

        // Roll no Hero (apenas translação e escala suave, sem tocar na imagem pura em FHD!)
        if (scrollY <= vh * 1.2) {
            const progress = Math.min(scrollY / vh, 1);

            if (heroVideo) {
                const scaleVal = 1.02 + progress * 0.05;
                const translateYVal = scrollY * 0.28;
                heroVideo.style.transform = `scale(${scaleVal}) translateY(${translateYVal}px)`;
            }

            if (heroContent) {
                const textOpacity = Math.max(1 - progress * 1.7, 0);
                const textTranslate = -scrollY * 0.24;
                heroContent.style.opacity = textOpacity;
                heroContent.style.transform = `translateY(${textTranslate}px)`;
            }

            if (scrollIndicator) {
                scrollIndicator.style.opacity = Math.max(1 - progress * 4, 0);
            }
        }

        // Navbar Apple adaptativa (vidro escuro sobre o vídeo e vidro claro sobre o conteúdo)
        if (appleNav) {
            if (heroVideo && scrollY <= vh * 0.7) {
                appleNav.classList.add('on-hero');
            } else {
                appleNav.classList.remove('on-hero');
            }
        }

        isTicking = false;
    };

    window.addEventListener('scroll', () => {
        if (!isTicking) {
            window.requestAnimationFrame(onScrollUpdate);
            isTicking = true;
        }
    }, { passive: true });

    onScrollUpdate();

    // -------------------------------------------------------------
    // 7. Scroll Reveal Suave para Seções
    // -------------------------------------------------------------
    const revealElements = document.querySelectorAll('.project-card, .process-step, .manifesto-grid, .bio-photo-card, .bio-text-block, .matrix-column, .contact-channel-card, .contact-hub-left, .career-card, .personal-lifestyle-card, .role-badge, .skill-category, .apple-case-card');

    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px'
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
                const clearInlineTransform = () => {
                    el.style.transform = '';
                    el.style.transition = '';
                };
                el.addEventListener('transitionend', clearInlineTransform, { once: true });
                setTimeout(clearInlineTransform, 700);
                observer.unobserve(el);
            }
        });
    }, observerOptions);

    revealElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(24px)';
        el.style.transition = 'opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1), transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)';
        revealObserver.observe(el);
    });

    // -------------------------------------------------------------
    // 8. Controles do Carrossel Apple (cases.html)
    // -------------------------------------------------------------
    const carouselTrackWrapper = document.getElementById('apple-carousel-wrapper');
    const carouselPrevBtn = document.getElementById('apple-carousel-prev');
    const carouselNextBtn = document.getElementById('apple-carousel-next');

    if (carouselTrackWrapper && carouselPrevBtn && carouselNextBtn) {
        carouselPrevBtn.addEventListener('click', () => {
            carouselTrackWrapper.scrollBy({
                left: -440,
                behavior: 'smooth'
            });
        });

        carouselNextBtn.addEventListener('click', () => {
            carouselTrackWrapper.scrollBy({
                left: 440,
                behavior: 'smooth'
            });
        });
    }

    // -------------------------------------------------------------
    // 9. Scroll Suave para Links Internos
    // -------------------------------------------------------------
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId && targetId !== '#') {
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    e.preventDefault();
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // -------------------------------------------------------------
    // 10. Controle de Áudio do Banner com Legenda
    // -------------------------------------------------------------
    const methodologyVideo = document.getElementById('methodologyVideo');
    const toggleSoundBtn = document.getElementById('toggleMethodologySound');
    const soundIcon = document.getElementById('soundIcon');
    const soundText = document.getElementById('soundText');

    if (toggleSoundBtn && methodologyVideo) {
        toggleSoundBtn.addEventListener('click', () => {
            methodologyVideo.muted = !methodologyVideo.muted;
            if (methodologyVideo.muted) {
                if (soundIcon) soundIcon.className = 'ph ph-speaker-simple-slash';
                if (soundText) soundText.textContent = 'Ativar Áudio';
            } else {
                if (soundIcon) soundIcon.className = 'ph ph-speaker-simple-high';
                if (soundText) soundText.textContent = 'Desativar Áudio';
            }
        });
    }
});
