(function () {
  'use strict';
  var threads = [
    {id:'northline',title:'Northline Telecom | Customer export',author:'hexghost',date:'03 Dec 2026',replies:8,views:'936',last:'03 Dec, 06:12',category:'release',body:'Archived discussion about a reported customer export. The attachment was removed before this snapshot was collected.'},
    {id:'mastodon',title:'MASTODON.SOCIAL | User database sample',author:'nullbyte',date:'02 Dec 2026',replies:2,views:'2,841',last:'03 Dec, 07:46',category:'release',url:'mastodon-leak.html'},
    {id:'bookmarket',title:'BookMarket | 2025 customer archive',author:'zero_trace',date:'29 Nov 2026',replies:24,views:'4,102',last:'02 Dec, 21:15',category:'release',body:'Archive entry retained for reference. The original attachment is not available in this snapshot.'},
    {id:'orbis',title:'Orbis Gaming registration database',author:'cipher09',date:'27 Nov 2026',replies:3,views:'672',last:'01 Dec, 18:02',category:'release',body:'Registration database discussion. No downloadable file is retained in this archive.'},
    {id:'archive',title:'Looking for old database archives',author:'anonymous17',date:'26 Nov 2026',replies:11,views:'428',last:'01 Dec, 12:31',category:'discussion',body:'Does anyone have a catalogue of the older threads? Many attachments appear to have expired.'},
    {id:'cloud',title:'CloudHarbor | Incident discussion',author:'stackzero',date:'25 Nov 2026',replies:14,views:'1,203',last:'30 Nov, 16:42',category:'discussion',body:'Discussion only. No dataset was provided and the claims were not verified.'},
    {id:'transit',title:'MetroLink ticketing platform sample',author:'byteframe',date:'22 Nov 2026',replies:6,views:'785',last:'29 Nov, 09:11',category:'release',body:'The original sample is no longer available. This thread is retained for archive completeness.'},
    {id:'duplicates',title:'Identifying duplicate entries in CSV exports',author:'sable',date:'19 Nov 2026',replies:9,views:'540',last:'28 Nov, 14:25',category:'discussion',body:'Check the column headers and unique record identifiers before comparing two exports.'}
  ];
  var params = new URLSearchParams(location.search);
  var list = document.getElementById('threads');
  if (list) {
    var input = document.getElementById('search');
    var category = params.get('category');
    if (category === 'discussion') {
      document.querySelector('h1').textContent = 'Discussions';
      document.querySelector('.crumb').textContent = 'Forums / Discussions';
      var nav = document.querySelectorAll('.nav a'); nav[0].classList.remove('active'); nav[1].classList.add('active');
    }
    function render() {
      var terms = input.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
      var found = threads.filter(function(t){return (!category || t.category === category) && terms.every(function(term){return (t.title+' '+t.author+' '+t.category).toLowerCase().indexOf(term)!==-1;});});
      list.textContent = '';
      found.forEach(function(t){
        var row=document.createElement('div');row.className='thread-row';
        var main=document.createElement('div');var a=document.createElement('a');a.className='thread-title';a.href=t.url||('thread.html?id='+encodeURIComponent(t.id));a.textContent=t.title;main.appendChild(a);
        var meta=document.createElement('div');meta.className='meta';meta.textContent=t.author+' · '+t.date;main.appendChild(meta);row.appendChild(main);
        [t.replies,t.views,t.last].forEach(function(value,i){var cell=document.createElement('div');cell.className=i===2?'last':'num';cell.textContent=value;row.appendChild(cell);});list.appendChild(row);
      });
      document.getElementById('empty').hidden=found.length!==0;
      document.getElementById('summary').textContent='Showing '+found.length+' of '+threads.filter(function(t){return !category||t.category===category;}).length+' threads';
    }
    input.value=params.get('q')||'';input.addEventListener('input',render);document.getElementById('search-form').addEventListener('submit',function(e){e.preventDefault();render();});render();
  }
  if(document.getElementById('decoy-title')){
    var t=threads.filter(function(x){return x.id===params.get('id');})[0];
    if(t&&t.url){location.replace(t.url);return;}
    document.getElementById('decoy-title').textContent=t?t.title:'Thread not found';
    document.getElementById('decoy-author').textContent=t?t.author:'Archive';
    document.getElementById('decoy-date').textContent=t?t.date:'';
    document.getElementById('decoy-body').textContent=t?t.body:'Return to the forum to browse available threads.';
    document.title=(t?t.title:'Thread not found')+' | LeakBoard';
  }
})();
