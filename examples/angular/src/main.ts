import { Component } from '@angular/core'
import { bootstrapApplication } from '@angular/platform-browser'
import {
  aBIcon,
  africanAmericanManAtLaptop,
  threeXArrowsOneAboveTargetLineFill,
  threePeopleInAMeeting,
} from '@seemeplease/inclusive-images'
import {
  SmpFixedIconComponent,
  SmpIllustrationComponent,
  SmpInkIconComponent,
  SmpLineIconComponent,
} from '@seemeplease/inclusive-images/angular'

@Component({
  selector: 'app-root',
  imports: [SmpInkIconComponent, SmpFixedIconComponent, SmpLineIconComponent, SmpIllustrationComponent],
  template: `
    <main>
      <h1>Inclusive Images in Angular</h1>
      <p data-test="ink"><smp-ink-icon [asset]="ink" [size]="48" color="#3e9392" /></p>
      <p data-test="ink-again"><smp-ink-icon [asset]="ink" [size]="48" /></p>
      <button type="button" data-test="button">
        <smp-ink-icon [asset]="ink" decorative [size]="20" /> Accessibility settings
      </button>
      <p data-test="fixed"><smp-fixed-icon [asset]="fixed" [size]="48" /></p>
      <p data-test="line"><smp-line-icon [asset]="line" [size]="64" [strokeWidth]="1.5" /></p>
      <figure data-test="illustration"><smp-illustration [asset]="illustration" [width]="400" /></figure>
      <figure data-test="illustration-label">
        <smp-illustration [asset]="illustration" [height]="120" label="Our team, working from home" />
      </figure>
    </main>
  `,
})
class AppComponent {
  ink = threeXArrowsOneAboveTargetLineFill
  fixed = aBIcon
  line = threePeopleInAMeeting
  illustration = africanAmericanManAtLaptop
}

bootstrapApplication(AppComponent).catch((err) => console.error(err))
