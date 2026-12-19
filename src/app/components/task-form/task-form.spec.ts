import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { TaskForm } from './task-form';

describe('TaskForm', () => {
  let component: TaskForm;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaskForm],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    component = TestBed.createComponent(TaskForm).componentInstance;
  });

  it('est invalide quand le titre est vide', () => {
    expect(component.form.invalid).toBe(true);
  });

  it('est invalide quand le titre fait moins de 3 caractères', () => {
    component.form.controls.title.setValue('ab');
    expect(component.form.controls.title.hasError('minlength')).toBe(true);
    expect(component.form.invalid).toBe(true);
  });

  it('est valide avec un titre de 3 caractères ou plus', () => {
    component.form.controls.title.setValue('Lire');
    expect(component.form.valid).toBe(true);
  });

  it('a la priorité « medium » par défaut', () => {
    expect(component.form.controls.priority.value).toBe('medium');
  });
});
