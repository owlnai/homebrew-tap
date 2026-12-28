import {
    v as e
} from "./index-DVIvpw4x.js";
var t = e({
        chat_blocked: `Mensaje no enviado: aquí no caben amenazas ni insultos de odio.`,
        muted: `Ahora mismo no puedes escribir: la moderación te ha silenciado.`,
        gone: `Mensaje no enviado: esa persona ya no está en la isla.`
    }, {
        chat_blocked: `Message not sent: there is no room here for threats or hate speech.`,
        muted: `You can’t write right now: the moderators have muted you.`,
        gone: `Message not sent: they are no longer on the island.`
    }),
    n = {
        "blocked-text": e(`No se puede enviar: aquí no caben amenazas ni insultos de odio.`, `It can’t be sent: there is no room here for threats or hate speech.`),
        muted: t.muted,
        banned: e(`Tu acceso está suspendido por la moderación.`, `The moderators have suspended your access.`)
    },
    r = e => n[e] ? ? null,
    i = e({
        spam: `Spam`,
        abuse: `Insultos o acoso`,
        personal: `Datos personales`,
        impersonation: `Suplantación`,
        unsafe: `Enlace peligroso o engañoso`,
        paid: `No es gratis`,
        other: `Otro motivo`
    }, {
        spam: `Spam`,
        abuse: `Insults or harassment`,
        personal: `Personal details`,
        impersonation: `Impersonation`,
        unsafe: `Dangerous or misleading link`,
        paid: `Not free`,
        other: `Another reason`
    }),
    a = e({
        mute: `Silenciado`,
        ban: `Expulsado`
    }, {
        mute: `Muted`,
        ban: `Expelled`
    }),
    o = e({
        profile: `Perfil`,
        note: `Nota del buzón`,
        bottle: `Botella`,
        gift: `Regalo del árbol`
    }, {
        profile: `Profile`,
        note: `Mailbox note`,
        bottle: `Bottle`,
        gift: `Tree gift`
    }),
    s = e({
        dismiss: `descartó los reportes de`,
        remove: `retiró contenido de`,
        mute: `silenció a`,
        ban: `expulsó a`,
        lift: `levantó la sanción a`
    }, {
        dismiss: `dismissed the reports on`,
        remove: `removed content from`,
        mute: `muted`,
        ban: `expelled`,
        lift: `lifted the sanction on`
    }),
    c = e({
        60: `1 hora`,
        1440: `1 día`,
        10080: `1 semana`,
        43200: `30 días`,
        525600: `1 año`
    }, {
        60: `1 hour`,
        1440: `1 day`,
        10080: `1 week`,
        43200: `30 days`,
        525600: `1 year`
    }),
    l = e => i[e] ? ? e,
    u = e({
        title: `Moderación`,
        back: `Volver a la isla`,
        stats: `Estadísticas`,
        tabs: {
            reports: `Reportes`,
            players: `En la isla`,
            sanctions: `Sanciones`,
            log: `Registro`
        },
        loading: `Cargando…`,
        forbidden: `Esta página es solo para quien modera.`,
        forbiddenHint: `Entra en la isla con tu cuenta y vuelve aquí.`,
        failed: `No se ha podido cargar.`,
        actionFailed: `No se ha podido hacer. Prueba otra vez.`,
        retry: `Reintentar`,
        refresh: `Actualizar`,
        empty: {
            reports: `No hay nada pendiente.`,
            players: `Ahora mismo no hay nadie.`,
            sanctions: `No hay sanciones activas.`,
            log: `Todavía no hay movimientos.`
        },
        types: o,
        kinds: a,
        actions: s,
        durations: c,
        reason: l,
        reports: e => e === 1 ? `1 reporte` : `${e} reportes`,
        hidden: `Ya no se ve`,
        noText: `(sin texto)`,
        dismiss: `Descartar`,
        remove: `Retirar`,
        removeProfile: `Vaciar perfil`,
        sanction: `Sancionar`,
        guest: `invitado`,
        room: e => `Isla ${e}`,
        someone: `Sancionar a alguien que no está aquí`,
        who: `@usuario`,
        form: {
            kind: `Qué hacer`,
            mute: `Silenciar`,
            ban: `Expulsar`,
            duration: `Durante`,
            reason: `Motivo (solo lo ve la moderación)`,
            confirm: `Confirmar`,
            cancel: `Cancelar`,
            muteHint: `Puede jugar, pero no escribir en el chat, botellas, regalos, buzones ni su perfil.`,
            banHint: `Sale de la isla al momento y no puede volver hasta que termine.`
        },
        errors: {
            "is-admin": `No se puede sancionar a quien modera.`,
            "not-found": `No existe o ya no está.`
        },
        notLive: `Guardado, pero una isla no ha respondido: se aplicará cuando vuelva a entrar.`,
        until: e => `hasta ${e}`,
        lift: `Levantar`,
        more: `Ver anteriores`
    }, {
        title: `Moderation`,
        back: `Back to the island`,
        stats: `Statistics`,
        tabs: {
            reports: `Reports`,
            players: `On the island`,
            sanctions: `Sanctions`,
            log: `Log`
        },
        loading: `Loading…`,
        forbidden: `This page is only for moderators.`,
        forbiddenHint: `Enter the island with your account and come back here.`,
        failed: `It could not be loaded.`,
        actionFailed: `It could not be done. Try again.`,
        retry: `Try again`,
        refresh: `Refresh`,
        empty: {
            reports: `Nothing to review.`,
            players: `There is nobody right now.`,
            sanctions: `There are no active sanctions.`,
            log: `Nothing has happened yet.`
        },
        types: o,
        kinds: a,
        actions: s,
        durations: c,
        reason: l,
        reports: e => e === 1 ? `1 report` : `${e} reports`,
        hidden: `Already hidden`,
        noText: `(no text)`,
        dismiss: `Dismiss`,
        remove: `Remove`,
        removeProfile: `Clear profile`,
        sanction: `Sanction`,
        guest: `guest`,
        room: e => `Island ${e}`,
        someone: `Sanction somebody who is not here`,
        who: `@username`,
        form: {
            kind: `What to do`,
            mute: `Mute`,
            ban: `Expel`,
            duration: `For`,
            reason: `Reason (moderators only)`,
            confirm: `Confirm`,
            cancel: `Cancel`,
            muteHint: `They can play, but not write in the chat, bottles, gifts, mailboxes or their profile.`,
            banHint: `They leave the island at once and can’t come back until it ends.`
        },
        errors: {
            "is-admin": `Moderators can’t be sanctioned.`,
            "not-found": `It doesn’t exist or is no longer there.`
        },
        notLive: `Saved, but one island did not answer: it will apply when they next enter.`,
        until: e => `until ${e}`,
        lift: `Lift`,
        more: `See older ones`
    });
export {
    u as n, r, t
};