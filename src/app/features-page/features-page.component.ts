import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-features-page',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './features-page.component.html',
  styleUrl: './features-page.component.scss'
})
export class FeaturesPageComponent {
  readonly features = [
    { title: 'AI editing', description: 'Describe a change and review a suggested edit in context.', example: 'Refactor this function for readability.' },
    { title: 'Code explanations', description: 'Explore unfamiliar code with concise explanations.', example: 'Explain how this component renders its data.' },
    { title: 'Workspace tools', description: 'Keep your preferred themes, extensions and shortcuts close at hand.', example: 'Set up a familiar editor workspace.' }
  ];
  selected = 0;
}
