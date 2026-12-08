import { Component, input, output, ChangeDetectionStrategy } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
	selector: 'app-login',
	imports: [ReactiveFormsModule],
	templateUrl: './login.html',
	changeDetection: ChangeDetectionStrategy.Eager,
	styleUrl: './login.scss',
})
export class Login {
	errorMessage = input<string | null>(null);
	submitData = output<{ name: string; surname: string; password: string }>();

	loginForm = new FormGroup({
		name: new FormControl('', [Validators.required]),
		surname: new FormControl('', [Validators.required]),
		password: new FormControl('', [Validators.required]),
	});

	onSubmitAuth() {
		if (this.loginForm.invalid) return;

		const name = this.loginForm.value.name!;
		const surname = this.loginForm.value.surname!;
		const password = this.loginForm.value.password!;

		this.submitData.emit({ name, surname, password });
	}
}
