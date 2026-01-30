import { Component, effect, input, linkedSignal, output, signal } from '@angular/core';

@Component({
  selector: 'country-search-input',
  imports: [],
  templateUrl: './search-input.html'
})
export class SearchInput {
  placeholder = input('Buscar...')
  newSearch = output<string>();
  debounceTime = input(300);
  initialValue = input<string>('')

  inputValue = linkedSignal<string>(() => this.initialValue());

  debounceEffect = effect((onCleanup) => {
    const value = this.inputValue();

    const timeout = setTimeout(() => {
      this.newSearch.emit(value)
    }, this.debounceTime())

    onCleanup(() => {
      clearTimeout(timeout)
    })
  })
}
