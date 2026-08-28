document.addEventListener('DOMContentLoaded', () => {
	const primaryNav = document.querySelector('body > .page-shell > nav');

	if (!primaryNav) {
		return;
	}

	primaryNav.classList.add('primary-nav');
	primaryNav.setAttribute('aria-label', 'Main navigation');

	const brand = document.createElement('p');
	brand.className = 'nav-brand';
	brand.textContent = 'Collier Studios';
	primaryNav.prepend(brand);

	const toggle = document.createElement('button');
	toggle.className = 'nav-toggle';
	toggle.type = 'button';
	toggle.setAttribute('aria-label', 'Collapse navigation');
	toggle.setAttribute('aria-expanded', 'true');
	toggle.textContent = '‹';
	primaryNav.append(toggle);

	const setCollapsed = collapsed => {
		document.body.classList.toggle('sidebar-collapsed', collapsed);
		toggle.setAttribute('aria-expanded', String(!collapsed));
		toggle.setAttribute('aria-label', collapsed ? 'Expand navigation' : 'Collapse navigation');
		toggle.textContent = collapsed ? '›' : '‹';
		localStorage.setItem('sidebar-collapsed', String(collapsed));
	};

	toggle.addEventListener('click', () => {
		setCollapsed(!document.body.classList.contains('sidebar-collapsed'));
	});

	setCollapsed(localStorage.getItem('sidebar-collapsed') === 'true');
});