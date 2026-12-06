"use client";

import { useState, type CSSProperties } from "react";
import { ArrowIcon } from "./arrow-icon";

const money = new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 0 });
const decimal = new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 2 });

type AmountFieldProps = {
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  unit: string;
  hint?: string;
  onChange: (value: number) => void;
};

function AmountField({ id, label, value, min, max, step, unit, hint, onChange }: AmountFieldProps) {
  const [draft, setDraft] = useState<string | null>(null);
  const parsed = Number(draft?.replace(/\s/g, "").replace(",", "."));
  const invalid = draft !== null && (!draft.trim() || !Number.isFinite(parsed) || parsed < min || parsed > max);

  return (
    <div className="mortgage-field">
      <label htmlFor={id}>{label}<span>{hint}</span></label>
      <div className="mortgage-input">
        <input
          id={id}
          type="text"
          inputMode={step < 1 ? "decimal" : "numeric"}
          value={draft ?? decimal.format(value)}
          aria-invalid={invalid}
          aria-describedby={invalid ? `${id}-error` : undefined}
          onChange={(event) => {
            const text = event.target.value;
            setDraft(text);
            const number = Number(text.replace(/\s/g, "").replace(",", "."));
            if (text.trim() && Number.isFinite(number) && number >= min && number <= max) {
              onChange(step >= 1 ? Math.round(number) : number);
            }
          }}
          onBlur={() => {
            if (draft?.trim() && Number.isFinite(parsed)) onChange(Math.min(max, Math.max(min, step >= 1 ? Math.round(parsed) : parsed)));
            setDraft(null);
          }}
          onKeyDown={(event) => { if (event.key === "Enter") event.currentTarget.blur(); }}
        />
        <span>{unit}</span>
      </div>
      <input
        className="mortgage-range"
        type="range"
        aria-label={label}
        aria-valuetext={`${decimal.format(value)} ${unit}`}
        min={min} max={max} step={step} value={value}
        style={{ "--fill": `${((value - min) / (max - min)) * 100}%` } as CSSProperties}
        onChange={(event) => { setDraft(null); onChange(Number(event.target.value)); }}
      />
      {invalid && <span className="mortgage-error" id={`${id}-error`}>От {decimal.format(min)} до {decimal.format(max)}. Пока показан последний корректный расчёт.</span>}
    </div>
  );
}

export function MortgageCalculator() {
  const [price, setPrice] = useState(5000000);
  const [deposit, setDeposit] = useState(1000000);
  const [years, setYears] = useState(20);
  const [rate, setRate] = useState(18);
  const principal = price - deposit;
  const months = years * 12;
  const monthlyRate = rate / 1200;
  const payment = monthlyRate === 0
    ? principal / months
    : principal * monthlyRate / -Math.expm1(-months * Math.log1p(monthlyRate));
  const interest = Math.max(0, payment * months - principal);
  const summary = (
    <dl className="mortgage-summary">
      <div><dt>Сумма кредита</dt><dd>{money.format(principal)} ₽</dd></div>
      <div><dt>Проценты за весь срок</dt><dd>{money.format(interest)} ₽</dd></div>
      <div><dt>Всего с первым взносом</dt><dd>{money.format(price + interest)} ₽</dd></div>
    </dl>
  );

  return (
    <section className="mortgage-section" id="mortgage" aria-labelledby="mortgage-title">
      <div className="mortgage-heading">
        <h2 id="mortgage-title">Ваш платёж в месяц</h2>
        <p>Меняйте условия — расчёт сразу рядом.</p>
      </div>
      <div className="mortgage-layout">
        <div className="mortgage-result">
          <div className="mortgage-payment" role="status" aria-live="polite" aria-atomic="true">
            <span>{principal === 0 ? "Кредит не нужен" : "Ежемесячный платёж"}</span>
            <strong>{money.format(payment)} <small>₽<span> / мес.</span></small></strong>
          </div>
          {summary}
          <a className="button" href="tel:+79178538707">Уточнить условия <ArrowIcon /></a>
        </div>
        <div className="mortgage-controls">
          <AmountField id="mortgage-price" label="Стоимость квартиры" value={price} min={500000} max={30000000} step={50000} unit="₽" onChange={(value) => { setPrice(value); setDeposit(Math.min(deposit, value)); }} />
          <AmountField id="mortgage-deposit" label="Первоначальный взнос" hint={`${decimal.format(deposit / price * 100)}%`} value={deposit} min={0} max={price} step={10000} unit="₽" onChange={setDeposit} />
          <div className="mortgage-pair">
            <AmountField id="mortgage-years" label="Срок кредита" value={years} min={1} max={30} step={1} unit="лет" onChange={setYears} />
            <AmountField id="mortgage-rate" label="Ставка в год" value={rate} min={0} max={35} step={0.1} unit="%" onChange={setRate} />
          </div>
          <details className="mortgage-mobile-details">
            <summary>Подробности расчёта</summary>
            {summary}
          </details>
          <p className="mortgage-note">Цена и ставка — для примера. Расчёт предварительный, без страховки и комиссий. Доступные программы, стоимость и условия уточняйте в отделе продаж.</p>
        </div>
      </div>
    </section>
  );
}
