import { Component, inject, signal, ChangeDetectionStrategy, input } from '@angular/core';
import { Login } from '../login/login';
import { AuthService } from '../../services/auth';
import { Router } from '@angular/router';

@Component({
	selector: 'app-home',
	imports: [Login],
	templateUrl: './home.html',
	changeDetection: ChangeDetectionStrategy.Eager,
	styleUrl: './home.scss',
})
export class Home {
	private router = inject(Router);
	authService = inject(AuthService);

	loginError = signal<string | null>(null);
	isWakingUp = signal(false);

	constructor() {
		this.authService.wakeUpServer();
	}

	onLogin(auth: { name: string; surname: string; password: string }) {
		this.loginError.set(null);
		const slowTimer = setTimeout(() => this.isWakingUp.set(true), 3000);

		this.authService.login(auth.name, auth.surname, auth.password).subscribe({
			next: ({ token, employee }) => {
				clearTimeout(slowTimer);
				this.isWakingUp.set(false);
				sessionStorage.setItem('token', token);
				sessionStorage.setItem('employee', JSON.stringify(employee));
				this.router.navigate(['/dashboard']);
			},
			error: () => {
				clearTimeout(slowTimer);
				this.isWakingUp.set(false);
				this.loginError.set('Invalid name, surname, or password.');
			},
		});
	}
}
