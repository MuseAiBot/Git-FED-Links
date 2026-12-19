// Git-FED Links page logic. Extracted from the original single-file page, Dec 19, 2026.

(function () {
      var counts = { bsky: 0, nsfw: 0, github: 0, da: 878 };
      function render() {
        function set(id, val) {
          var el = document.getElementById(id);
          if (el) el.textContent = Number(val).toLocaleString();
        }
        set('stat-bsky', counts.bsky);
        set('stat-nsfw', counts.nsfw);
        set('stat-github', counts.github);
        set('stat-da', counts.da);
        var total = counts.bsky + counts.nsfw + counts.github + counts.da;
        var t = document.getElementById('stat-total');
        if (t) t.textContent = total.toLocaleString();
      }
      render();
      fetch('https://public.api.bsky.app/xrpc/app.bsky.actor.getProfile?actor=git-fed.bsky.social')
        .then(function (r) { return r.json(); })
        .then(function (d) { counts.bsky = d.followersCount || 0; render(); })
        .catch(function () {});
      fetch('https://public.api.bsky.app/xrpc/app.bsky.actor.getProfile?actor=patreonnsfw.bsky.social')
        .then(function (r) { return r.json(); })
        .then(function (d) { counts.nsfw = d.followersCount || 0; render(); })
        .catch(function () {});
      fetch('https://api.github.com/users/git-fed')
        .then(function (r) { return r.json(); })
        .then(function (d) { counts.github = d.followers || 0; render(); })
        .catch(function () {});
    })();

function unlockSupport() {
    document.getElementById('age-gate').style.display = 'none';
    document.getElementById('support-content').style.display = 'block';
    try { sessionStorage.setItem('fedlinks_18plus', '1'); } catch (e) {}
  }
  (function () {
    try { if (sessionStorage.getItem('fedlinks_18plus') === '1') unlockSupport(); } catch (e) {}
    var f = document.getElementById('substack-form');
    if (f) f.addEventListener('submit', function (e) {
      e.preventDefault();
      var email = document.getElementById('substack-email').value.trim();
      var msg = document.getElementById('substack-msg');
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { msg.textContent = 'Please enter a valid email address.'; return; }
      msg.textContent = 'Subscribing…';
      var body = new URLSearchParams(); body.append('email', email); body.append('source', 'embed');
      fetch('https://gitfed.substack.com/api/v1/free?nojs=true', {
        method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: body.toString()
      }).then(function (r) { return r.json().catch(function(){ return {}; }).then(function(d){ return {ok: r.ok, d: d}; }); })
        .then(function (res) {
          if (res.ok) { msg.textContent = "You're subscribed. Welcome aboard!"; f.reset(); }
          else { msg.textContent = 'Something went wrong — opening subscribe page…'; window.open('https://gitfed.substack.com/subscribe?email=' + encodeURIComponent(email), '_blank'); }
        })
        .catch(function () { msg.textContent = 'Opening subscribe page…'; window.open('https://gitfed.substack.com/subscribe?email=' + encodeURIComponent(email), '_blank'); });
    });
  })();

if (window.paypal) {
    paypal.Buttons({
      style: { shape: 'rect', color: 'gold', layout: 'vertical', label: 'subscribe' },
      createSubscription: function (data, actions) {
        return actions.subscription.create({ plan_id: 'P-4FD24238VX4902214NK2XP2Y', quantity: 1 });
      },
      onApprove: function (data) { alert(data.subscriptionID); }
    }).render('#paypal-button-container-P-4FD24238VX4902214NK2XP2Y');
  }

if (window.kofiWidgetOverlay) {
    kofiWidgetOverlay.draw('fedpromptly', {
      'type': 'floating-chat',
      'floating-chat.donateButton.text': 'Support me',
      'floating-chat.donateButton.background-color': '#00b9fe',
      'floating-chat.donateButton.text-color': '#fff'
    });
  }

(function () {
        var box = document.getElementById('github-repos');
        fetch('https://api.github.com/users/git-fed/repos?sort=stars&per_page=20', { headers: { 'Accept': 'application/vnd.github+json' } })
          .then(function (r) { if (!r.ok) throw new Error('GitHub API unavailable'); return r.json(); })
          .then(function (repos) {
            if (!Array.isArray(repos) || !repos.length) throw new Error('No repositories returned');
            var top = repos.filter(function (r) { return !r.fork; })
              .sort(function (a, b) { return (b.stargazers_count || 0) - (a.stargazers_count || 0); })
              .slice(0, 3);
            box.replaceChildren();
            top.forEach(function (repo) {
              var card = document.createElement('a'); card.className = 'repo-card'; card.href = repo.html_url; card.target = '_blank'; card.rel = 'noopener';
              var title = document.createElement('strong'); title.textContent = repo.name;
              var desc = document.createElement('span'); desc.className = 'repo-desc'; desc.textContent = repo.description || 'A FED-OS project repository.';
              var meta = document.createElement('span'); meta.className = 'repo-meta'; meta.textContent = (repo.language || 'Repository') + ' · ★ ' + (repo.stargazers_count || 0);
              card.append(title, desc, meta); box.appendChild(card);
            });
          })
          .catch(function () { box.innerHTML = '<div class="repo-loading">Live repository preview is unavailable right now. <a href="https://github.com/FED-OS" target="_blank" rel="noopener" style="color:#f5c518;">Open FED-OS on GitHub ↗</a></div>'; });
      })();

(function () {
      var box = document.getElementById('latest-posts');
      fetch('https://public.api.bsky.app/xrpc/app.bsky.feed.getAuthorFeed?actor=git-fed.bsky.social&limit=3')
        .then(function (r) { return r.json(); })
        .then(function (data) {
          var feed = (data && data.feed) || [];
          if (!feed.length) { box.innerHTML = '<div class="widget-box">No recent posts.</div>'; return; }
          box.innerHTML = feed.map(function (item) {
            var p = item.post || {};
            var rec = p.record || {};
            var text = (rec.text || '').slice(0, 180);
            var date = '';
            try { date = new Date(rec.createdAt).toLocaleDateString(); } catch (e) {}
            var uri = p.uri || '';
            var rkey = uri.split('/').pop();
            var url = 'https://bsky.app/profile/git-fed.bsky.social/post/' + rkey;
            var likes = p.likeCount || 0;
            var reposts = p.repostCount || 0;
            var replies = p.replyCount || 0;
            var img = '';
            try {
              var images = p.embed && p.embed.images;
              if (images && images.length) {
                var thumb = images[0].thumb || images[0].fullsize;
                if (thumb) img = '<img src="' + thumb + '" style="width:100%;border-radius:8px;margin-bottom:10px;" loading="lazy" />';
              }
            } catch (e) {}
            return '<a class="btn" href="' + url + '" target="_blank" rel="noopener" style="text-align:left;">'
              + img
              + '<span style="display:block;">' + text.replace(/</g, '&lt;') + '</span>'
              + '<span class="sub">❤️ ' + likes + ' &nbsp; 🔁 ' + reposts + ' &nbsp; 💬 ' + replies + ' &nbsp; · ' + date + '</span></a>';
          }).join('');
        })
        .catch(function () {
          box.innerHTML = '<div class="widget-box">Could not load latest posts.</div>';
        });
    })();
