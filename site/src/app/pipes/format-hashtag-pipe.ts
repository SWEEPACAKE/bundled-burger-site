import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'formatHashtag',
  standalone: true
})
export class FormatHashtagPipe implements PipeTransform {

  transform(value: string | null | undefined): string {
    if (!value) return '';
    return value.replace(/(#\S+)/g, '<span class="highlight">$1</span>');
  }

}
