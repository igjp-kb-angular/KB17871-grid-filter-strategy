import { Component, OnInit, ViewChild} from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  changei18n,
  IgxGridComponent,
  FilteringStrategy,
  IgxColumnComponent,
} from '@infragistics/igniteui-angular';
import { registerLocaleData } from '@angular/common';
import { IgxResourceStringsJA } from 'igniteui-angular-i18n';
import localeJA from '@angular/common/locales/ja';
import { DATA } from './data/nwindData';

@Component({
  selector: 'app-root',
  imports: [IgxGridComponent, FormsModule, IgxColumnComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  @ViewChild('grid1', { read: IgxGridComponent, static: true })
  public grid1: IgxGridComponent;
  public data: any[];
  public strategy = new CustomFilterStrategy();

  public formatDateOptions = {
    format: 'shortTime'
  };

  public ngOnInit(): void {
    registerLocaleData(localeJA);
    changei18n(IgxResourceStringsJA);
    this.data = DATA;
  }
}

export class CustomFilterStrategy extends FilteringStrategy {
  public override findMatchByExpression(rec: object, expr): boolean {
    const cond = expr.condition;
    const val =
      expr.fieldName === 'OrderDate'
        ? this.getFormattedDate(
            this.getFieldValue(rec, expr.fieldName),
            expr.searchVal
          )
        : this.getFieldValue(rec, expr.fieldName);
    return cond.logic(val, expr.searchVal);
  }
  //searchValue の日付（年/月/日）はそのままにして、時刻（時/分）だけを dataValue に合わせた Date を作成する
  public getFormattedDate(dataValue: Date, searchValue: Date) {
      const result = new Date(searchValue); // searchValue をコピーする
      result.setHours(dataValue.getHours(), dataValue.getMinutes(), 0, 0); // 時・分を合わせる
      return result;
  }
}

