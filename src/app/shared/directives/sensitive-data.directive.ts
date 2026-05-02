import { Directive, ElementRef, HostListener, Input, OnInit, Renderer2 } from '@angular/core';
import { AuthService } from '../../core/services/auth.service';
import { AuditService } from '../../core/services/audit.service';

@Directive({
  selector: '[appSensitiveData]',
  standalone: false
})
export class SensitiveDataDirective implements OnInit {
  @Input() appSensitiveData: boolean = true;
  @Input() maskChar: string = '*';

  private originalText: string = '';
  private isVisible: boolean = false;

  constructor(
    private el: ElementRef,
    private renderer: Renderer2,
    private authService: AuthService,
    private auditService: AuditService
  ) {}

  ngOnInit(): void {
    if (this.appSensitiveData && !this.authService.peutVoirDonneesSensibles()) {
      this.originalText = this.el.nativeElement.textContent?.trim() || 'donnee-sensible';
      this.masquer();
      this.isVisible = false;
    } else {
      this.isVisible = true;
    }
  }

  @HostListener('click')
  onClick(): void {
    if (!this.authService.peutVoirDonneesSensibles()) {
      // Simulate Audit Alerting attempt to break security
      const patientId = this.el.nativeElement.dataset['patientId'] || 'unknown';
      this.auditService.log('VIEW_DENIED_SENSITIVE', patientId);
      return; 
    }

    this.isVisible = !this.isVisible;

    if (this.isVisible) {
      this.afficher();
      const patientId = this.el.nativeElement.dataset['patientId'] || 'unknown';
      this.auditService.log('VIEW_SENSITIVE', patientId);
    } else {
      this.masquer();
    }
  }

  private masquer(): void {
    const length = this.originalText.length || 15;
    this.renderer.setProperty(this.el.nativeElement, 'textContent', this.maskChar.repeat(length));
    this.renderer.addClass(this.el.nativeElement, 'donnee-masquee');
  }

  private afficher(): void {
    this.renderer.setProperty(this.el.nativeElement, 'textContent', this.originalText);
    this.renderer.removeClass(this.el.nativeElement, 'donnee-masquee');
  }
}
