// // // // // import { Component } from '@angular/core';
// // // // // import { CommonModule } from '@angular/common';
// // // // // import { FormsModule } from '@angular/forms';
// // // // // import { Router } from '@angular/router';
// // // // // import { AuthService } from '../../services/auth.service';
// // // // // import { ToastService } from '../../services/toast.service';

// // // // // @Component({
// // // // //   selector: 'app-login',
// // // // //   standalone: true,
// // // // //   imports: [CommonModule, FormsModule],
// // // // //   styles: [
// // // // //     `
// // // // //       :host {
// // // // //         display: block;
// // // // //         font-family:

// // // // //           'Inter',
// // // // //           -apple-system,
// // // // //           BlinkMacSystemFont,
// // // // //           'Segoe UI',
// // // // //           Roboto,
// // // // //           Helvetica,
// // // // //           Arial,
// // // // //           sans-serif;
// // // // //       }

// // // // //       /* ===== Layout ===== */
// // // // //       .login-screen {
// // // // //         min-height: 100vh;
// // // // //         display: grid;
// // // // //         grid-template-columns: 1.1fr 1fr;
// // // // //       }

// // // // //       /* ===== LEFT: Brand Side (Kept as you liked it) ===== */
// // // // //       .brand-side {
// // // // //         position: relative;
// // // // //         display: flex;
// // // // //         flex-direction: column;
// // // // //         justify-content: space-between;
// // // // //         padding: 56px 64px;
// // // // //         color: #ffffff;
// // // // //         overflow: hidden;
// // // // //         background:
// // // // //           linear-gradient(rgba(10, 20, 35, 0.88), rgba(10, 20, 35, 0.96)),
// // // // //           url('https://cdn.salla.sa/dPpwa/301720f3-8a11-48a5-87ea-26347b1b9926-1000x1000-UGhkF1JPJPJi0T7TS6X6Y8C0rhq9LA8laF9bF9Vm.jpg')
// // // // //             center / cover no-repeat;
// // // // //       }

// // // // //       .brand-top {
// // // // //         display: flex;
// // // // //         align-items: center;
// // // // //         gap: 16px;
// // // // //         z-index: 2;
// // // // //       }

// // // // //       .mark {
// // // // //         width: 52px;
// // // // //         height: 52px;
// // // // //         flex-shrink: 0;
// // // // //         display: flex;
// // // // //         align-items: center;
// // // // //         justify-content: center;
// // // // //         border: 2px solid #d4a84b;
// // // // //         border-radius: 50%;
// // // // //         font-family: var(--font-display, sans-serif);
// // // // //         font-weight: 700;
// // // // //         font-size: 18px;
// // // // //         color: #d4a84b;
// // // // //         background: rgba(0, 0, 0, 0.4);
// // // // //       }

// // // // //       .brand-name {
// // // // //         margin: 0;
// // // // //         font-family: var(--font-display, sans-serif);
// // // // //         font-size: 24px;
// // // // //         font-weight: 700;
// // // // //         letter-spacing: 0.2px;
// // // // //         line-height: 1.2;
// // // // //       }

// // // // //       .brand-tag {
// // // // //         margin: 6px 0 0;
// // // // //         font-size: 11px;
// // // // //         letter-spacing: 0.8px;
// // // // //         text-transform: uppercase;
// // // // //         color: #9ca3af;
// // // // //       }

// // // // //       .brand-middle {
// // // // //         margin: 48px 0;
// // // // //         z-index: 2;
// // // // //       }

// // // // //       .headline {
// // // // //         margin: 0 0 16px;
// // // // //         max-width: 480px;
// // // // //         font-family: var(--font-display, sans-serif);
// // // // //         font-size: 38px;
// // // // //         line-height: 1.2;
// // // // //         font-weight: 700;
// // // // //       }

// // // // //       .headline em {
// // // // //         font-style: normal;
// // // // //         color: #d4a84b;
// // // // //       }

// // // // //       .lead {
// // // // //         margin: 0 0 36px;
// // // // //         max-width: 460px;
// // // // //         font-size: 15px;
// // // // //         line-height: 1.6;
// // // // //         color: #d1d5db;
// // // // //       }

// // // // //       .features {
// // // // //         list-style: none;
// // // // //         margin: 0;
// // // // //         padding: 0;
// // // // //         display: grid;
// // // // //         gap: 14px;
// // // // //         max-width: 480px;
// // // // //       }

// // // // //       .features li {
// // // // //         display: flex;
// // // // //         align-items: center;
// // // // //         gap: 14px;
// // // // //         padding: 14px 18px;
// // // // //         font-size: 14px;
// // // // //         font-weight: 500;
// // // // //         background: rgba(15, 25, 40, 0.7);
// // // // //         border: 1px solid rgba(255, 255, 255, 0.08);
// // // // //         border-left: 3px solid #d4a84b;
// // // // //         border-radius: 8px;
// // // // //         backdrop-filter: blur(8px);
// // // // //         opacity: 0;
// // // // //         transform: translateX(-10px);
// // // // //         animation: slide-in 0.55s ease forwards;
// // // // //       }

// // // // //       .features li:nth-child(2) {
// // // // //         animation-delay: 0.1s;
// // // // //         border-left-color: #4ade80;
// // // // //       }
// // // // //       .features li:nth-child(3) {
// // // // //         animation-delay: 0.2s;
// // // // //       }
// // // // //       .features li:nth-child(4) {
// // // // //         animation-delay: 0.3s;
// // // // //         border-left-color: #4ade80;
// // // // //       }

// // // // //       .features svg {
// // // // //         width: 20px;
// // // // //         height: 20px;
// // // // //         flex-shrink: 0;
// // // // //         color: #d4a84b;
// // // // //       }
// // // // //       .features li:nth-child(even) svg {
// // // // //         color: #4ade80;
// // // // //       }

// // // // //       @keyframes slide-in {
// // // // //         to {
// // // // //           opacity: 1;
// // // // //           transform: none;
// // // // //         }
// // // // //       }

// // // // //       .brand-bottom {
// // // // //         display: flex;
// // // // //         align-items: center;
// // // // //         gap: 12px;
// // // // //         font-size: 12px;
// // // // //         color: #9ca3af;
// // // // //         z-index: 2;
// // // // //       }

// // // // //       .brand-bottom::before {
// // // // //         content: '';
// // // // //         width: 28px;
// // // // //         height: 4px;
// // // // //         background: repeating-linear-gradient(
// // // // //           90deg,
// // // // //           #d4a84b 0 7px,
// // // // //           transparent 7px 12px
// // // // //         );
// // // // //       }

// // // // //       /* ===== RIGHT: Modern Form Side (Based on your screenshot) ===== */
// // // // //       .form-side {
// // // // //         display: flex;
// // // // //         align-items: center;
// // // // //         justify-content: center;
// // // // //         padding: 40px 20px;
// // // // //         /* Subtle grid pattern background */
// // // // //         background-color: #f4f6fb;
// // // // //         background-image:
// // // // //           linear-gradient(rgba(255, 255, 255, 0.6) 1px, transparent 1px),
// // // // //           linear-gradient(90deg, rgba(255, 255, 255, 0.6) 1px, transparent 1px);
// // // // //         background-size: 40px 40px;
// // // // //         background-position: center;
// // // // //       }

// // // // //       .form-card {
// // // // //         width: 100%;
// // // // //         max-width: 460px;
// // // // //         background: #ffffff;
// // // // //         border-radius: 20px;
// // // // //         box-shadow:
// // // // //           0 20px 40px -10px rgba(0, 0, 0, 0.05),
// // // // //           0 0 20px rgba(0, 0, 0, 0.02);
// // // // //         overflow: hidden;
// // // // //         border: 1px solid #eef2f6;
// // // // //         animation: rise 0.5s cubic-bezier(0.2, 0.8, 0.2, 1) both;
// // // // //       }

// // // // //       /* Top gradient line */
// // // // //       .card-top-bar {
// // // // //         height: 6px;
// // // // //         background: linear-gradient(90deg, #6366f1, #3b82f6, #10b981);
// // // // //       }

// // // // //       .card-content {
// // // // //         padding: 40px 40px 32px;
// // // // //       }

// // // // //       @keyframes rise {
// // // // //         from {
// // // // //           opacity: 0;
// // // // //           transform: translateY(20px);
// // // // //         }
// // // // //         to {
// // // // //           opacity: 1;
// // // // //           transform: none;
// // // // //         }
// // // // //       }

// // // // //       /* Badge */
// // // // //       .secure-badge {
// // // // //         display: inline-flex;
// // // // //         align-items: center;
// // // // //         gap: 6px;
// // // // //         padding: 6px 12px;
// // // // //         background: #ecfdf5;
// // // // //         color: #059669;
// // // // //         font-size: 12px;
// // // // //         font-weight: 600;
// // // // //         border-radius: 20px;
// // // // //         margin-bottom: 24px;
// // // // //         border: 1px solid #d1fae5;
// // // // //       }
// // // // //       .secure-badge svg {
// // // // //         width: 14px;
// // // // //         height: 14px;
// // // // //       }

// // // // //       .card-content h2 {
// // // // //         margin: 0 0 8px;
// // // // //         font-size: 32px;
// // // // //         font-weight: 800;
// // // // //         color: #111827;
// // // // //         letter-spacing: -0.5px;
// // // // //       }

// // // // //       .card-content .sub {
// // // // //         margin: 0 0 32px;
// // // // //         font-size: 14px;
// // // // //         color: #6b7280;
// // // // //         line-height: 1.5;
// // // // //       }

// // // // //       /* Error Message */
// // // // //       .login-error {
// // // // //         display: flex;
// // // // //         gap: 10px;
// // // // //         align-items: flex-start;
// // // // //         margin-bottom: 24px;
// // // // //         padding: 14px;
// // // // //         font-size: 13px;
// // // // //         color: #b91c1c;
// // // // //         background: #fef2f2;
// // // // //         border: 1px solid #fecaca;
// // // // //         border-radius: 10px;
// // // // //         animation: shake 0.4s;
// // // // //       }
// // // // //       @keyframes shake {
// // // // //         20%,
// // // // //         60% {
// // // // //           transform: translateX(-5px);
// // // // //         }
// // // // //         40%,
// // // // //         80% {
// // // // //           transform: translateX(5px);
// // // // //         }
// // // // //       }

// // // // //       /* Form Fields */
// // // // //       .form-group {
// // // // //         margin-bottom: 24px;
// // // // //       }

// // // // //       .label-row {
// // // // //         display: flex;
// // // // //         justify-content: space-between;
// // // // //         align-items: center;
// // // // //         margin-bottom: 8px;
// // // // //       }

// // // // //       .form-group label {
// // // // //         display: block;
// // // // //         font-size: 14px;
// // // // //         font-weight: 600;
// // // // //         color: #111827;
// // // // //       }

// // // // //       .forgot-link {
// // // // //         font-size: 13px;
// // // // //         font-weight: 600;
// // // // //         color: #6366f1;
// // // // //         text-decoration: none;
// // // // //         cursor: pointer;
// // // // //         transition: color 0.2s;
// // // // //       }
// // // // //       .forgot-link:hover {
// // // // //         color: #4f46e5;
// // // // //         text-decoration: underline;
// // // // //       }

// // // // //       .input-wrapper {
// // // // //         position: relative;
// // // // //         display: flex;
// // // // //         align-items: center;
// // // // //       }

// // // // //       .input-icon-box {
// // // // //         position: absolute;
// // // // //         left: 12px;
// // // // //         width: 32px;
// // // // //         height: 32px;
// // // // //         background: #eef2ff;
// // // // //         border-radius: 8px;
// // // // //         display: flex;
// // // // //         align-items: center;
// // // // //         justify-content: center;
// // // // //         color: #6366f1;
// // // // //         pointer-events: none;
// // // // //         transition: all 0.2s;
// // // // //       }
// // // // //       .input-icon-box svg {
// // // // //         width: 18px;
// // // // //         height: 18px;
// // // // //       }

// // // // //       .input-wrapper input {
// // // // //         width: 100%;
// // // // //         padding: 14px 14px 14px 56px;
// // // // //         border: 1.5px solid #e5e7eb;
// // // // //         border-radius: 12px;
// // // // //         background: #ffffff;
// // // // //         color: #111827;
// // // // //         font-size: 14px;
// // // // //         font-weight: 500;
// // // // //         outline: none;
// // // // //         transition: all 0.2s ease;
// // // // //       }

// // // // //       .input-wrapper input::placeholder {
// // // // //         color: #9ca3af;
// // // // //         font-weight: 400;
// // // // //       }

// // // // //       /* Focus State */
// // // // //       .input-wrapper input:focus {
// // // // //         border-color: #6366f1;
// // // // //         box-shadow: 0 0 0 4px rgba(99, 102, 241, 0.1);
// // // // //       }

// // // // //       .input-wrapper input:focus + .input-icon-box {
// // // // //         background: #6366f1;
// // // // //         color: #ffffff;
// // // // //       }

// // // // //       .eye-btn {
// // // // //         position: absolute;
// // // // //         right: 12px;
// // // // //         background: transparent;
// // // // //         border: none;
// // // // //         color: #9ca3af;
// // // // //         cursor: pointer;
// // // // //         padding: 4px;
// // // // //         display: flex;
// // // // //         align-items: center;
// // // // //         justify-content: center;
// // // // //         border-radius: 6px;
// // // // //         transition: color 0.2s;
// // // // //       }
// // // // //       .eye-btn:hover {
// // // // //         color: #4b5563;
// // // // //       }
// // // // //       .eye-btn svg {
// // // // //         width: 20px;
// // // // //         height: 20px;
// // // // //       }

// // // // //       .caps-warning {
// // // // //         margin-top: 6px;
// // // // //         font-size: 12px;
// // // // //         color: #d97706;
// // // // //         font-weight: 500;
// // // // //       }

// // // // //       /* Submit Button */
// // // // //       .submit-btn {
// // // // //         width: 100%;
// // // // //         padding: 16px;
// // // // //         background: #6366f1; /* Indigo */
// // // // //         color: #ffffff;
// // // // //         border: none;
// // // // //         border-radius: 12px;
// // // // //         font-size: 15px;
// // // // //         font-weight: 600;
// // // // //         cursor: pointer;
// // // // //         display: flex;
// // // // //         align-items: center;
// // // // //         justify-content: center;
// // // // //         gap: 8px;
// // // // //         transition: all 0.2s ease;
// // // // //         box-shadow: 0 4px 12px rgba(99, 102, 241, 0.3);
// // // // //         margin-top: 8px;
// // // // //       }

// // // // //       .submit-btn:hover:not(:disabled) {
// // // // //         background: #4f46e5;
// // // // //         transform: translateY(-2px);
// // // // //         box-shadow: 0 6px 16px rgba(99, 102, 241, 0.4);
// // // // //       }

// // // // //       .submit-btn:active:not(:disabled) {
// // // // //         transform: translateY(0);
// // // // //       }

// // // // //       .submit-btn:disabled {
// // // // //         opacity: 0.7;
// // // // //         cursor: not-allowed;
// // // // //         background: #9ca3af;
// // // // //         box-shadow: none;
// // // // //       }

// // // // //       .submit-btn svg {
// // // // //         width: 18px;
// // // // //         height: 18px;
// // // // //       }

// // // // //       .spinner {
// // // // //         width: 18px;
// // // // //         height: 18px;
// // // // //         border: 2px solid rgba(255, 255, 255, 0.3);
// // // // //         border-top-color: #ffffff;
// // // // //         border-radius: 50%;
// // // // //         animation: spin 0.7s linear infinite;
// // // // //       }
// // // // //       @keyframes spin {
// // // // //         to {
// // // // //           transform: rotate(360deg);
// // // // //         }
// // // // //       }

// // // // //       /* Bottom Features Footer */
// // // // //       .card-footer {
// // // // //         display: grid;
// // // // //         grid-template-columns: repeat(3, 1fr);
// // // // //         background: #f9fafb;
// // // // //         border-top: 1px solid #eef2f6;
// // // // //       }

// // // // //       .footer-item {
// // // // //         display: flex;
// // // // //         flex-direction: column;
// // // // //         align-items: center;
// // // // //         justify-content: center;
// // // // //         padding: 20px 10px;
// // // // //         gap: 8px;
// // // // //         text-align: center;
// // // // //       }

// // // // //       .footer-item:not(:last-child) {
// // // // //         border-right: 1px solid #eef2f6;
// // // // //       }

// // // // //       .footer-item svg {
// // // // //         width: 20px;
// // // // //         height: 20px;
// // // // //         color: #6366f1;
// // // // //       }

// // // // //       .footer-item span {
// // // // //         font-size: 11px;
// // // // //         font-weight: 500;
// // // // //         color: #6b7280;
// // // // //       }

// // // // //       /* ===== Responsive ===== */
// // // // //       @media (max-width: 900px) {
// // // // //         .login-screen {
// // // // //           grid-template-columns: 1fr;
// // // // //           grid-template-rows: auto 1fr;
// // // // //         }
// // // // //         .brand-side {
// // // // //           padding: 40px 24px;
// // // // //           min-height: 220px;
// // // // //         }
// // // // //         .brand-middle,
// // // // //         .brand-bottom {
// // // // //           display: none;
// // // // //         }
// // // // //         .form-side {
// // // // //           padding: 24px 16px;
// // // // //           align-items: flex-start;
// // // // //         }
// // // // //         .card-content {
// // // // //           padding: 32px 24px 24px;
// // // // //         }
// // // // //       }

// // // // //       @media (prefers-reduced-motion: reduce) {
// // // // //         .features li,
// // // // //         .form-card,
// // // // //         .login-error {
// // // // //           animation: none;
// // // // //         }
// // // // //       }
// // // // //     `,
// // // // //   ],
// // // // //   template: `
// // // // //     <div class="login-screen">
// // // // //       <!-- LEFT: business brand panel -->
// // // // //       <aside class="brand-side">
// // // // //         <div class="brand-top">
// // // // //           <div class="mark">STS</div>
// // // // //           <div>
// // // // //             <h1 class="brand-name">Tanveer --- Ledger</h1>
// // // // //             <p class="brand-tag">Factory Billing &amp; Customer Management</p>
// // // // //           </div>
// // // // //         </div>

// // // // //         <div class="brand-middle">
// // // // //           <h2 class="headline">
// // // // //             Every bill, payment and balance — <em>in one ledger.</em>
// // // // //           </h2>
// // // // //           <p class="lead">
// // // // //             Manage customer accounts, create and track bills, record payments
// // // // //             and keep your monthly statements accurate and up to date.
// // // // //           </p>
// // // // //           <ul class="features">
// // // // //             <li>
// // // // //               <svg
// // // // //                 viewBox="0 0 24 24"
// // // // //                 fill="none"
// // // // //                 stroke="currentColor"
// // // // //                 stroke-width="2"
// // // // //                 stroke-linecap="round"
// // // // //                 stroke-linejoin="round"
// // // // //               >
// // // // //                 <path d="M6 3h9l4 4v14H6z" />
// // // // //                 <path d="M14 3v5h5M9 13h7M9 17h7" />
// // // // //               </svg>
// // // // //               Bills &amp; invoices
// // // // //             </li>
// // // // //             <li>
// // // // //               <svg
// // // // //                 viewBox="0 0 24 24"
// // // // //                 fill="none"
// // // // //                 stroke="currentColor"
// // // // //                 stroke-width="2"
// // // // //                 stroke-linecap="round"
// // // // //                 stroke-linejoin="round"
// // // // //               >
// // // // //                 <circle cx="9" cy="8" r="3.5" />
// // // // //                 <path
// // // // //                   d="M2.5 20a6.5 6.5 0 0 1 13 0M16 5a3.5 3.5 0 0 1 0 7M18 14.5a6.5 6.5 0 0 1 3.5 5.5"
// // // // //                 />
// // // // //               </svg>
// // // // //               Customer accounts &amp; ledger
// // // // //             </li>
// // // // //             <li>
// // // // //               <svg
// // // // //                 viewBox="0 0 24 24"
// // // // //                 fill="none"
// // // // //                 stroke="currentColor"
// // // // //                 stroke-width="2"
// // // // //                 stroke-linecap="round"
// // // // //                 stroke-linejoin="round"
// // // // //               >
// // // // //                 <rect x="2.5" y="6" width="19" height="13" rx="2" />
// // // // //                 <path d="M2.5 10.5h19M6.5 15h3" />
// // // // //               </svg>
// // // // //               Payments, arrears &amp; advances
// // // // //             </li>
// // // // //             <li>
// // // // //               <svg
// // // // //                 viewBox="0 0 24 24"
// // // // //                 fill="none"
// // // // //                 stroke="currentColor"
// // // // //                 stroke-width="2"
// // // // //                 stroke-linecap="round"
// // // // //                 stroke-linejoin="round"
// // // // //               >
// // // // //                 <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
// // // // //               </svg>
// // // // //               Monthly statements &amp; reports
// // // // //             </li>
// // // // //           </ul>
// // // // //         </div>

// // // // //         <div class="brand-bottom">Authorised administrators only</div>
// // // // //       </aside>

// // // // //       <!-- RIGHT: Modern Form Side -->
// // // // //       <main class="form-side">
// // // // //         <div class="form-card">
// // // // //           <!-- Top Gradient Border -->
// // // // //           <div class="card-top-bar"></div>

// // // // //           <div class="card-content">
// // // // //             <!-- Secure Badge -->
// // // // //             <div class="secure-badge">
// // // // //               <svg
// // // // //                 viewBox="0 0 24 24"
// // // // //                 fill="none"
// // // // //                 stroke="currentColor"
// // // // //                 stroke-width="2.5"
// // // // //                 stroke-linecap="round"
// // // // //                 stroke-linejoin="round"
// // // // //               >
// // // // //                 <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
// // // // //                 <path d="m9 12 2 2 4-4" />
// // // // //               </svg>
// // // // //               Secure sign-in
// // // // //             </div>

// // // // //             <h2>Welcome back</h2>
// // // // //             <p class="sub">Enter your credentials to access your workspace.</p>

// // // // //             <div class="login-error" role="alert" *ngIf="error">
// // // // //               <span>⚠</span><span>{{ error }}</span>
// // // // //             </div>

// // // // //             <form (ngSubmit)="submit()">
// // // // //               <!-- Email Field -->
// // // // //               <div class="form-group">
// // // // //                 <label for="login-email">Email address</label>
// // // // //                 <div class="input-wrapper">
// // // // //                   <div class="input-icon-box">
// // // // //                     <svg
// // // // //                       viewBox="0 0 24 24"
// // // // //                       fill="none"
// // // // //                       stroke="currentColor"
// // // // //                       stroke-width="2"
// // // // //                       stroke-linecap="round"
// // // // //                       stroke-linejoin="round"
// // // // //                     >
// // // // //                       <rect x="3" y="5" width="18" height="14" rx="2" />
// // // // //                       <path d="m3 7 9 6 9-6" />
// // // // //                     </svg>
// // // // //                   </div>
// // // // //                   <input
// // // // //                     id="login-email"
// // // // //                     type="email"
// // // // //                     [(ngModel)]="email"
// // // // //                     name="email"
// // // // //                     placeholder="you@company.com"
// // // // //                     autocomplete="username"
// // // // //                     required
// // // // //                   />
// // // // //                 </div>
// // // // //               </div>

// // // // //               <!-- Password Field -->
// // // // //               <div class="form-group">
// // // // //                 <div class="label-row">
// // // // //                   <label for="login-password">Password</label>
// // // // //                   <!-- <a class="forgot-link" (click)="forgot()">Forgot password?</a> -->
// // // // //                 </div>
// // // // //                 <div class="input-wrapper">
// // // // //                   <div class="input-icon-box">
// // // // //                     <svg
// // // // //                       viewBox="0 0 24 24"
// // // // //                       fill="none"
// // // // //                       stroke="currentColor"
// // // // //                       stroke-width="2"
// // // // //                       stroke-linecap="round"
// // // // //                       stroke-linejoin="round"
// // // // //                     >
// // // // //                       <rect x="4" y="11" width="16" height="10" rx="2" />
// // // // //                       <path d="M8 11V7a4 4 0 0 1 8 0v4" />
// // // // //                     </svg>
// // // // //                   </div>
// // // // //                   <input
// // // // //                     id="login-password"
// // // // //                     [type]="showPassword ? 'text' : 'password'"
// // // // //                     [(ngModel)]="password"
// // // // //                     name="password"
// // // // //                     placeholder="Enter your password"
// // // // //                     autocomplete="current-password"
// // // // //                     (keydown)="checkCaps($event)"
// // // // //                     (keyup)="checkCaps($event)"
// // // // //                     (blur)="capsLock = false"
// // // // //                     required
// // // // //                   />
// // // // //                   <button
// // // // //                     type="button"
// // // // //                     class="eye-btn"
// // // // //                     (click)="showPassword = !showPassword"
// // // // //                     [attr.aria-label]="
// // // // //                       showPassword ? 'Hide password' : 'Show password'
// // // // //                     "
// // // // //                   >
// // // // //                     <svg
// // // // //                       *ngIf="!showPassword"
// // // // //                       viewBox="0 0 24 24"
// // // // //                       fill="none"
// // // // //                       stroke="currentColor"
// // // // //                       stroke-width="2"
// // // // //                       stroke-linecap="round"
// // // // //                       stroke-linejoin="round"
// // // // //                     >
// // // // //                       <path
// // // // //                         d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"
// // // // //                       />
// // // // //                       <circle cx="12" cy="12" r="3" />
// // // // //                     </svg>
// // // // //                     <svg
// // // // //                       *ngIf="showPassword"
// // // // //                       viewBox="0 0 24 24"
// // // // //                       fill="none"
// // // // //                       stroke="currentColor"
// // // // //                       stroke-width="2"
// // // // //                       stroke-linecap="round"
// // // // //                       stroke-linejoin="round"
// // // // //                     >
// // // // //                       <path d="M3 3l18 18" />
// // // // //                       <path
// // // // //                         d="M10.6 6.1A10.8 10.8 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3.2 4.1M6.5 6.9C3.7 8.7 2 12 2 12s3.6 7 10 7a10 10 0 0 0 4-.8"
// // // // //                       />
// // // // //                       <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" />
// // // // //                     </svg>
// // // // //                   </button>
// // // // //                 </div>
// // // // //                 <div class="caps-warning" *ngIf="capsLock">Caps Lock is on</div>
// // // // //               </div>

// // // // //               <!-- Submit Button -->
// // // // //               <button type="submit" class="submit-btn" [disabled]="loading">
// // // // //                 <span class="spinner" *ngIf="loading"></span>
// // // // //                 <ng-container *ngIf="!loading">
// // // // //                   Sign in
// // // // //                   <svg
// // // // //                     viewBox="0 0 24 24"
// // // // //                     fill="none"
// // // // //                     stroke="currentColor"
// // // // //                     stroke-width="2"
// // // // //                     stroke-linecap="round"
// // // // //                     stroke-linejoin="round"
// // // // //                   >
// // // // //                     <path d="M5 12h14M12 5l7 7-7 7" />
// // // // //                   </svg>
// // // // //                 </ng-container>
// // // // //                 <span *ngIf="loading">Signing in...</span>
// // // // //               </button>
// // // // //             </form>
// // // // //           </div>

// // // // //           <!-- Bottom Feature Bar -->
// // // // //           <div class="card-footer">
// // // // //             <div class="footer-item">
// // // // //               <svg
// // // // //                 viewBox="0 0 24 24"
// // // // //                 fill="none"
// // // // //                 stroke="currentColor"
// // // // //                 stroke-width="2"
// // // // //                 stroke-linecap="round"
// // // // //                 stroke-linejoin="round"
// // // // //               >
// // // // //                 <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
// // // // //                 <path d="M7 11V7a5 5 0 0 1 10 0v4" />
// // // // //               </svg>
// // // // //               <span>Encrypted sign-in</span>
// // // // //             </div>
// // // // //             <div class="footer-item">
// // // // //               <svg
// // // // //                 viewBox="0 0 24 24"
// // // // //                 fill="none"
// // // // //                 stroke="currentColor"
// // // // //                 stroke-width="2"
// // // // //                 stroke-linecap="round"
// // // // //                 stroke-linejoin="round"
// // // // //               >
// // // // //                 <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
// // // // //               </svg>
// // // // //               <span>Role-based access</span>
// // // // //             </div>
// // // // //             <div class="footer-item">
// // // // //               <svg
// // // // //                 viewBox="0 0 24 24"
// // // // //                 fill="none"
// // // // //                 stroke="currentColor"
// // // // //                 stroke-width="2"
// // // // //                 stroke-linecap="round"
// // // // //                 stroke-linejoin="round"
// // // // //               >
// // // // //                 <rect x="4" y="4" width="16" height="16" rx="2" ry="2" />
// // // // //                 <path
// // // // //                   d="M9 9h6v6H9zM4 9h2M18 9h2M4 15h2M18 15h2M9 4v2M15 4v2M9 18v2M15 18v2"
// // // // //                 />
// // // // //               </svg>
// // // // //               <span>Company-level data</span>
// // // // //             </div>
// // // // //           </div>
// // // // //         </div>
// // // // //       </main>
// // // // //     </div>
// // // // //   `,
// // // // // })
// // // // // export class LoginComponent {
// // // // //   email = '';
// // // // //   password = '';
// // // // //   error = '';
// // // // //   loading = false;
// // // // //   showPassword = false;
// // // // //   capsLock = false;

// // // // //   constructor(
// // // // //     private auth: AuthService,
// // // // //     private router: Router,
// // // // //     private toast: ToastService,
// // // // //   ) {}

// // // // //   checkCaps(event: KeyboardEvent): void {
// // // // //     this.capsLock =
// // // // //       !!event.getModifierState && event.getModifierState('CapsLock');
// // // // //   }

// // // // //   submit(): void {
// // // // //     if (!this.email || !this.password) return;
// // // // //     this.loading = true;
// // // // //     this.error = '';
// // // // //     this.auth.login(this.email, this.password).subscribe({
// // // // //       next: () => {
// // // // //         this.loading = false;
// // // // //         this.router.navigate(['/dashboard']);
// // // // //       },
// // // // //       error: (err) => {
// // // // //         this.loading = false;
// // // // //         this.error =
// // // // //           err?.error?.message || 'Invalid email or password. Please try again.';
// // // // //       },
// // // // //     });
// // // // //   }

// // // // //   forgot(): void {
// // // // //     this.toast.error(
// // // // //       'Password reset is not wired to email in this build. Use the demo credentials shown below.',
// // // // //     );
// // // // //   }
// // // // // }
// // // // import { Component } from '@angular/core';
// // // // import { CommonModule } from '@angular/common';
// // // // import { FormsModule } from '@angular/forms';
// // // // import { Router } from '@angular/router';
// // // // import { AuthService } from '../../services/auth.service';
// // // // import { ToastService } from '../../services/toast.service';
// // // // // Company logo, saved right here in this file exactly like the invoice component does.
// // // // // STEP: invoice-preview.component.ts se `const INVOICE_LOGO = '...'` wali poori line
// // // // // copy kar ke neeche wali line ki jagah paste kar dein (sirf naam LOGIN_LOGO rakhein).
// // // // const LOGIN_LOGO = 'data:image/png;base64,PASTE_THE_SAME_LOGO_STRING_HERE';

// // // // @Component({
// // // //   selector: 'app-login',
// // // //   standalone: true,
// // // //   imports: [CommonModule, FormsModule],
// // // //   styles: [
// // // //     `
// // // //       :host {
// // // //         display: block;
// // // //         font-family:
// // // //           'Inter',
// // // //           -apple-system,
// // // //           BlinkMacSystemFont,
// // // //           'Segoe UI',
// // // //           Roboto,
// // // //           Helvetica,
// // // //           Arial,
// // // //           sans-serif;
// // // //       }

// // // //       /* ===== Layout ===== */
// // // //       .login-screen {
// // // //         min-height: 100vh;
// // // //         display: grid;
// // // //         grid-template-columns: 1.1fr 1fr;
// // // //       }

// // // //       /* ===== LEFT: Brand Side (Kept as you liked it) ===== */
// // // //       .brand-side {
// // // //         position: relative;
// // // //         display: flex;
// // // //         flex-direction: column;
// // // //         justify-content: space-between;
// // // //         padding: 56px 64px;
// // // //         color: #ffffff;
// // // //         overflow: hidden;
// // // //         background:
// // // //           linear-gradient(rgba(10, 20, 35, 0.88), rgba(10, 20, 35, 0.96)),
// // // //           url('https://cdn.salla.sa/dPpwa/301720f3-8a11-48a5-87ea-26347b1b9926-1000x1000-UGhkF1JPJPJi0T7TS6X6Y8C0rhq9LA8laF9bF9Vm.jpg')
// // // //             center / cover no-repeat;
// // // //       }

// // // //       .brand-top {
// // // //         display: flex;
// // // //         align-items: center;
// // // //         gap: 16px;
// // // //         z-index: 2;
// // // //       }

// // // //       /* CHANGED: replaces the old circular "STS" .mark with the real company logo */
// // // //       .brand-logo {
// // // //         height: 52px;
// // // //         width: auto;
// // // //         flex-shrink: 0;
// // // //         object-fit: contain;
// // // //         background: #ffffff;
// // // //         border-radius: 10px;
// // // //         padding: 4px 8px;
// // // //         display: block;
// // // //       }

// // // //       .brand-name {
// // // //         margin: 0;
// // // //         font-family: var(--font-display, sans-serif);
// // // //         font-size: 24px;
// // // //         font-weight: 700;
// // // //         letter-spacing: 0.2px;
// // // //         line-height: 1.2;
// // // //       }

// // // //       .brand-tag {
// // // //         margin: 6px 0 0;
// // // //         font-size: 11px;
// // // //         letter-spacing: 0.8px;
// // // //         text-transform: uppercase;
// // // //         color: #9ca3af;
// // // //       }

// // // //       .brand-middle {
// // // //         margin: 48px 0;
// // // //         z-index: 2;
// // // //       }

// // // //       .headline {
// // // //         margin: 0 0 16px;
// // // //         max-width: 480px;
// // // //         font-family: var(--font-display, sans-serif);
// // // //         font-size: 38px;
// // // //         line-height: 1.2;
// // // //         font-weight: 700;
// // // //       }

// // // //       .headline em {
// // // //         font-style: normal;
// // // //         color: #d4a84b;
// // // //       }

// // // //       .lead {
// // // //         margin: 0 0 36px;
// // // //         max-width: 460px;
// // // //         font-size: 15px;
// // // //         line-height: 1.6;
// // // //         color: #d1d5db;
// // // //       }

// // // //       .features {
// // // //         list-style: none;
// // // //         margin: 0;
// // // //         padding: 0;
// // // //         display: grid;
// // // //         gap: 14px;
// // // //         max-width: 480px;
// // // //       }

// // // //       .features li {
// // // //         display: flex;
// // // //         align-items: center;
// // // //         gap: 14px;
// // // //         padding: 14px 18px;
// // // //         font-size: 14px;
// // // //         font-weight: 500;
// // // //         background: rgba(15, 25, 40, 0.7);
// // // //         border: 1px solid rgba(255, 255, 255, 0.08);
// // // //         border-left: 3px solid #d4a84b;
// // // //         border-radius: 8px;
// // // //         backdrop-filter: blur(8px);
// // // //         opacity: 0;
// // // //         transform: translateX(-10px);
// // // //         animation: slide-in 0.55s ease forwards;
// // // //       }

// // // //       .features li:nth-child(2) {
// // // //         animation-delay: 0.1s;
// // // //         border-left-color: #4ade80;
// // // //       }
// // // //       .features li:nth-child(3) {
// // // //         animation-delay: 0.2s;
// // // //       }
// // // //       .features li:nth-child(4) {
// // // //         animation-delay: 0.3s;
// // // //         border-left-color: #4ade80;
// // // //       }

// // // //       .features svg {
// // // //         width: 20px;
// // // //         height: 20px;
// // // //         flex-shrink: 0;
// // // //         color: #d4a84b;
// // // //       }
// // // //       .features li:nth-child(even) svg {
// // // //         color: #4ade80;
// // // //       }

// // // //       @keyframes slide-in {
// // // //         to {
// // // //           opacity: 1;
// // // //           transform: none;
// // // //         }
// // // //       }

// // // //       .brand-bottom {
// // // //         display: flex;
// // // //         align-items: center;
// // // //         gap: 12px;
// // // //         font-size: 12px;
// // // //         color: #9ca3af;
// // // //         z-index: 2;
// // // //       }

// // // //       .brand-bottom::before {
// // // //         content: '';
// // // //         width: 28px;
// // // //         height: 4px;
// // // //         background: repeating-linear-gradient(
// // // //           90deg,
// // // //           #d4a84b 0 7px,
// // // //           transparent 7px 12px
// // // //         );
// // // //       }

// // // //       /* ===== RIGHT: Modern Form Side (Based on your screenshot) ===== */
// // // //       .form-side {
// // // //         display: flex;
// // // //         align-items: center;
// // // //         justify-content: center;
// // // //         padding: 40px 20px;
// // // //         /* Subtle grid pattern background */
// // // //         background-color: #f4f6fb;
// // // //         background-image:
// // // //           linear-gradient(rgba(255, 255, 255, 0.6) 1px, transparent 1px),
// // // //           linear-gradient(90deg, rgba(255, 255, 255, 0.6) 1px, transparent 1px);
// // // //         background-size: 40px 40px;
// // // //         background-position: center;
// // // //       }

// // // //       .form-card {
// // // //         width: 100%;
// // // //         max-width: 460px;
// // // //         background: #ffffff;
// // // //         border-radius: 20px;
// // // //         box-shadow:
// // // //           0 20px 40px -10px rgba(0, 0, 0, 0.05),
// // // //           0 0 20px rgba(0, 0, 0, 0.02);
// // // //         overflow: hidden;
// // // //         border: 1px solid #eef2f6;
// // // //         animation: rise 0.5s cubic-bezier(0.2, 0.8, 0.2, 1) both;
// // // //       }

// // // //       /* Top gradient line */
// // // //       .card-top-bar {
// // // //         height: 6px;
// // // //         background: linear-gradient(90deg, #6366f1, #3b82f6, #10b981);
// // // //       }

// // // //       .card-content {
// // // //         padding: 40px 40px 32px;
// // // //       }

// // // //       @keyframes rise {
// // // //         from {
// // // //           opacity: 0;
// // // //           transform: translateY(20px);
// // // //         }
// // // //         to {
// // // //           opacity: 1;
// // // //           transform: none;
// // // //         }
// // // //       }

// // // //       /* Badge */
// // // //       .secure-badge {
// // // //         display: inline-flex;
// // // //         align-items: center;
// // // //         gap: 6px;
// // // //         padding: 6px 12px;
// // // //         background: #ecfdf5;
// // // //         color: #059669;
// // // //         font-size: 12px;
// // // //         font-weight: 600;
// // // //         border-radius: 20px;
// // // //         margin-bottom: 24px;
// // // //         border: 1px solid #d1fae5;
// // // //       }
// // // //       .secure-badge svg {
// // // //         width: 14px;
// // // //         height: 14px;
// // // //       }

// // // //       .card-content h2 {
// // // //         margin: 0 0 8px;
// // // //         font-size: 32px;
// // // //         font-weight: 800;
// // // //         color: #111827;
// // // //         letter-spacing: -0.5px;
// // // //       }

// // // //       .card-content .sub {
// // // //         margin: 0 0 32px;
// // // //         font-size: 14px;
// // // //         color: #6b7280;
// // // //         line-height: 1.5;
// // // //       }

// // // //       /* Error Message */
// // // //       .login-error {
// // // //         display: flex;
// // // //         gap: 10px;
// // // //         align-items: flex-start;
// // // //         margin-bottom: 24px;
// // // //         padding: 14px;
// // // //         font-size: 13px;
// // // //         color: #b91c1c;
// // // //         background: #fef2f2;
// // // //         border: 1px solid #fecaca;
// // // //         border-radius: 10px;
// // // //         animation: shake 0.4s;
// // // //       }
// // // //       @keyframes shake {
// // // //         20%,
// // // //         60% {
// // // //           transform: translateX(-5px);
// // // //         }
// // // //         40%,
// // // //         80% {
// // // //           transform: translateX(5px);
// // // //         }
// // // //       }

// // // //       /* Form Fields */
// // // //       .form-group {
// // // //         margin-bottom: 24px;
// // // //       }

// // // //       .label-row {
// // // //         display: flex;
// // // //         justify-content: space-between;
// // // //         align-items: center;
// // // //         margin-bottom: 8px;
// // // //       }

// // // //       .form-group label {
// // // //         display: block;
// // // //         font-size: 14px;
// // // //         font-weight: 600;
// // // //         color: #111827;
// // // //       }

// // // //       .forgot-link {
// // // //         font-size: 13px;
// // // //         font-weight: 600;
// // // //         color: #6366f1;
// // // //         text-decoration: none;
// // // //         cursor: pointer;
// // // //         transition: color 0.2s;
// // // //       }
// // // //       .forgot-link:hover {
// // // //         color: #4f46e5;
// // // //         text-decoration: underline;
// // // //       }

// // // //       .input-wrapper {
// // // //         position: relative;
// // // //         display: flex;
// // // //         align-items: center;
// // // //       }

// // // //       .input-icon-box {
// // // //         position: absolute;
// // // //         left: 12px;
// // // //         width: 32px;
// // // //         height: 32px;
// // // //         background: #eef2ff;
// // // //         border-radius: 8px;
// // // //         display: flex;
// // // //         align-items: center;
// // // //         justify-content: center;
// // // //         color: #6366f1;
// // // //         pointer-events: none;
// // // //         transition: all 0.2s;
// // // //       }
// // // //       .input-icon-box svg {
// // // //         width: 18px;
// // // //         height: 18px;
// // // //       }

// // // //       .input-wrapper input {
// // // //         width: 100%;
// // // //         padding: 14px 14px 14px 56px;
// // // //         border: 1.5px solid #e5e7eb;
// // // //         border-radius: 12px;
// // // //         background: #ffffff;
// // // //         color: #111827;
// // // //         font-size: 14px;
// // // //         font-weight: 500;
// // // //         outline: none;
// // // //         transition: all 0.2s ease;
// // // //       }

// // // //       .input-wrapper input::placeholder {
// // // //         color: #9ca3af;
// // // //         font-weight: 400;
// // // //       }

// // // //       /* Focus State */
// // // //       .input-wrapper input:focus {
// // // //         border-color: #6366f1;
// // // //         box-shadow: 0 0 0 4px rgba(99, 102, 241, 0.1);
// // // //       }

// // // //       .input-wrapper input:focus + .input-icon-box {
// // // //         background: #6366f1;
// // // //         color: #ffffff;
// // // //       }

// // // //       .eye-btn {
// // // //         position: absolute;
// // // //         right: 12px;
// // // //         background: transparent;
// // // //         border: none;
// // // //         color: #9ca3af;
// // // //         cursor: pointer;
// // // //         padding: 4px;
// // // //         display: flex;
// // // //         align-items: center;
// // // //         justify-content: center;
// // // //         border-radius: 6px;
// // // //         transition: color 0.2s;
// // // //       }
// // // //       .eye-btn:hover {
// // // //         color: #4b5563;
// // // //       }
// // // //       .eye-btn svg {
// // // //         width: 20px;
// // // //         height: 20px;
// // // //       }

// // // //       .caps-warning {
// // // //         margin-top: 6px;
// // // //         font-size: 12px;
// // // //         color: #d97706;
// // // //         font-weight: 500;
// // // //       }

// // // //       /* Submit Button */
// // // //       .submit-btn {
// // // //         width: 100%;
// // // //         padding: 16px;
// // // //         background: #6366f1; /* Indigo */
// // // //         color: #ffffff;
// // // //         border: none;
// // // //         border-radius: 12px;
// // // //         font-size: 15px;
// // // //         font-weight: 600;
// // // //         cursor: pointer;
// // // //         display: flex;
// // // //         align-items: center;
// // // //         justify-content: center;
// // // //         gap: 8px;
// // // //         transition: all 0.2s ease;
// // // //         box-shadow: 0 4px 12px rgba(99, 102, 241, 0.3);
// // // //         margin-top: 8px;
// // // //       }

// // // //       .submit-btn:hover:not(:disabled) {
// // // //         background: #4f46e5;
// // // //         transform: translateY(-2px);
// // // //         box-shadow: 0 6px 16px rgba(99, 102, 241, 0.4);
// // // //       }

// // // //       .submit-btn:active:not(:disabled) {
// // // //         transform: translateY(0);
// // // //       }

// // // //       .submit-btn:disabled {
// // // //         opacity: 0.7;
// // // //         cursor: not-allowed;
// // // //         background: #9ca3af;
// // // //         box-shadow: none;
// // // //       }

// // // //       .submit-btn svg {
// // // //         width: 18px;
// // // //         height: 18px;
// // // //       }

// // // //       .spinner {
// // // //         width: 18px;
// // // //         height: 18px;
// // // //         border: 2px solid rgba(255, 255, 255, 0.3);
// // // //         border-top-color: #ffffff;
// // // //         border-radius: 50%;
// // // //         animation: spin 0.7s linear infinite;
// // // //       }
// // // //       @keyframes spin {
// // // //         to {
// // // //           transform: rotate(360deg);
// // // //         }
// // // //       }

// // // //       /* Bottom Features Footer */
// // // //       .card-footer {
// // // //         display: grid;
// // // //         grid-template-columns: repeat(3, 1fr);
// // // //         background: #f9fafb;
// // // //         border-top: 1px solid #eef2f6;
// // // //       }

// // // //       .footer-item {
// // // //         display: flex;
// // // //         flex-direction: column;
// // // //         align-items: center;
// // // //         justify-content: center;
// // // //         padding: 20px 10px;
// // // //         gap: 8px;
// // // //         text-align: center;
// // // //       }

// // // //       .footer-item:not(:last-child) {
// // // //         border-right: 1px solid #eef2f6;
// // // //       }

// // // //       .footer-item svg {
// // // //         width: 20px;
// // // //         height: 20px;
// // // //         color: #6366f1;
// // // //       }

// // // //       .footer-item span {
// // // //         font-size: 11px;
// // // //         font-weight: 500;
// // // //         color: #6b7280;
// // // //       }

// // // //       /* ===== Responsive ===== */
// // // //       @media (max-width: 900px) {
// // // //         .login-screen {
// // // //           grid-template-columns: 1fr;
// // // //           grid-template-rows: auto 1fr;
// // // //         }
// // // //         .brand-side {
// // // //           padding: 40px 24px;
// // // //           min-height: 220px;
// // // //         }
// // // //         .brand-middle,
// // // //         .brand-bottom {
// // // //           display: none;
// // // //         }
// // // //         .form-side {
// // // //           padding: 24px 16px;
// // // //           align-items: flex-start;
// // // //         }
// // // //         .card-content {
// // // //           padding: 32px 24px 24px;
// // // //         }
// // // //       }

// // // //       @media (prefers-reduced-motion: reduce) {
// // // //         .features li,
// // // //         .form-card,
// // // //         .login-error {
// // // //           animation: none;
// // // //         }
// // // //       }
// // // //     `,
// // // //   ],
// // // //   template: `
// // // //     <div class="login-screen">
// // // //       <!-- LEFT: business brand panel -->
// // // //       <aside class="brand-side">
// // // //         <!-- CHANGED: real company logo + "Tanveer Industries" title -->
// // // //         <div class="brand-top">
// // // //           <img class="brand-logo" [src]="logoSrc" alt="Tanveer Industries" />
// // // //           <div>
// // // //             <h1 class="brand-name">Tanveer Industries</h1>
// // // //             <p class="brand-tag">Factory Billing &amp; Customer Management</p>
// // // //           </div>
// // // //         </div>

// // // //         <div class="brand-middle">
// // // //           <h2 class="headline">
// // // //             Every bill, payment and balance — <em>in one ledger.</em>
// // // //           </h2>
// // // //           <p class="lead">
// // // //             Manage customer accounts, create and track bills, record payments
// // // //             and keep your monthly statements accurate and up to date.
// // // //           </p>
// // // //           <ul class="features">
// // // //             <li>
// // // //               <svg
// // // //                 viewBox="0 0 24 24"
// // // //                 fill="none"
// // // //                 stroke="currentColor"
// // // //                 stroke-width="2"
// // // //                 stroke-linecap="round"
// // // //                 stroke-linejoin="round"
// // // //               >
// // // //                 <path d="M6 3h9l4 4v14H6z" />
// // // //                 <path d="M14 3v5h5M9 13h7M9 17h7" />
// // // //               </svg>
// // // //               Bills &amp; invoices
// // // //             </li>
// // // //             <li>
// // // //               <svg
// // // //                 viewBox="0 0 24 24"
// // // //                 fill="none"
// // // //                 stroke="currentColor"
// // // //                 stroke-width="2"
// // // //                 stroke-linecap="round"
// // // //                 stroke-linejoin="round"
// // // //               >
// // // //                 <circle cx="9" cy="8" r="3.5" />
// // // //                 <path
// // // //                   d="M2.5 20a6.5 6.5 0 0 1 13 0M16 5a3.5 3.5 0 0 1 0 7M18 14.5a6.5 6.5 0 0 1 3.5 5.5"
// // // //                 />
// // // //               </svg>
// // // //               Customer accounts &amp; ledger
// // // //             </li>
// // // //             <li>
// // // //               <svg
// // // //                 viewBox="0 0 24 24"
// // // //                 fill="none"
// // // //                 stroke="currentColor"
// // // //                 stroke-width="2"
// // // //                 stroke-linecap="round"
// // // //                 stroke-linejoin="round"
// // // //               >
// // // //                 <rect x="2.5" y="6" width="19" height="13" rx="2" />
// // // //                 <path d="M2.5 10.5h19M6.5 15h3" />
// // // //               </svg>
// // // //               Payments, arrears &amp; advances
// // // //             </li>
// // // //             <li>
// // // //               <svg
// // // //                 viewBox="0 0 24 24"
// // // //                 fill="none"
// // // //                 stroke="currentColor"
// // // //                 stroke-width="2"
// // // //                 stroke-linecap="round"
// // // //                 stroke-linejoin="round"
// // // //               >
// // // //                 <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
// // // //               </svg>
// // // //               Monthly statements &amp; reports
// // // //             </li>
// // // //           </ul>
// // // //         </div>

// // // //         <div class="brand-bottom">Authorised administrators only</div>
// // // //       </aside>

// // // //       <!-- RIGHT: Modern Form Side -->
// // // //       <main class="form-side">
// // // //         <div class="form-card">
// // // //           <!-- Top Gradient Border -->
// // // //           <div class="card-top-bar"></div>

// // // //           <div class="card-content">
// // // //             <!-- Secure Badge -->
// // // //             <div class="secure-badge">
// // // //               <svg
// // // //                 viewBox="0 0 24 24"
// // // //                 fill="none"
// // // //                 stroke="currentColor"
// // // //                 stroke-width="2.5"
// // // //                 stroke-linecap="round"
// // // //                 stroke-linejoin="round"
// // // //               >
// // // //                 <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
// // // //                 <path d="m9 12 2 2 4-4" />
// // // //               </svg>
// // // //               Secure sign-in
// // // //             </div>

// // // //             <h2>Welcome back</h2>
// // // //             <p class="sub">Enter your credentials to access your workspace.</p>

// // // //             <div class="login-error" role="alert" *ngIf="error">
// // // //               <span>⚠</span><span>{{ error }}</span>
// // // //             </div>

// // // //             <form (ngSubmit)="submit()">
// // // //               <!-- Email Field -->
// // // //               <div class="form-group">
// // // //                 <label for="login-email">Email address</label>
// // // //                 <div class="input-wrapper">
// // // //                   <div class="input-icon-box">
// // // //                     <svg
// // // //                       viewBox="0 0 24 24"
// // // //                       fill="none"
// // // //                       stroke="currentColor"
// // // //                       stroke-width="2"
// // // //                       stroke-linecap="round"
// // // //                       stroke-linejoin="round"
// // // //                     >
// // // //                       <rect x="3" y="5" width="18" height="14" rx="2" />
// // // //                       <path d="m3 7 9 6 9-6" />
// // // //                     </svg>
// // // //                   </div>
// // // //                   <input
// // // //                     id="login-email"
// // // //                     type="email"
// // // //                     [(ngModel)]="email"
// // // //                     name="email"
// // // //                     placeholder="you@company.com"
// // // //                     autocomplete="username"
// // // //                     required
// // // //                   />
// // // //                 </div>
// // // //               </div>

// // // //               <!-- Password Field -->
// // // //               <div class="form-group">
// // // //                 <div class="label-row">
// // // //                   <label for="login-password">Password</label>
// // // //                   <!-- <a class="forgot-link" (click)="forgot()">Forgot password?</a> -->
// // // //                 </div>
// // // //                 <div class="input-wrapper">
// // // //                   <div class="input-icon-box">
// // // //                     <svg
// // // //                       viewBox="0 0 24 24"
// // // //                       fill="none"
// // // //                       stroke="currentColor"
// // // //                       stroke-width="2"
// // // //                       stroke-linecap="round"
// // // //                       stroke-linejoin="round"
// // // //                     >
// // // //                       <rect x="4" y="11" width="16" height="10" rx="2" />
// // // //                       <path d="M8 11V7a4 4 0 0 1 8 0v4" />
// // // //                     </svg>
// // // //                   </div>
// // // //                   <input
// // // //                     id="login-password"
// // // //                     [type]="showPassword ? 'text' : 'password'"
// // // //                     [(ngModel)]="password"
// // // //                     name="password"
// // // //                     placeholder="Enter your password"
// // // //                     autocomplete="current-password"
// // // //                     (keydown)="checkCaps($event)"
// // // //                     (keyup)="checkCaps($event)"
// // // //                     (blur)="capsLock = false"
// // // //                     required
// // // //                   />
// // // //                   <button
// // // //                     type="button"
// // // //                     class="eye-btn"
// // // //                     (click)="showPassword = !showPassword"
// // // //                     [attr.aria-label]="
// // // //                       showPassword ? 'Hide password' : 'Show password'
// // // //                     "
// // // //                   >
// // // //                     <svg
// // // //                       *ngIf="!showPassword"
// // // //                       viewBox="0 0 24 24"
// // // //                       fill="none"
// // // //                       stroke="currentColor"
// // // //                       stroke-width="2"
// // // //                       stroke-linecap="round"
// // // //                       stroke-linejoin="round"
// // // //                     >
// // // //                       <path
// // // //                         d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"
// // // //                       />
// // // //                       <circle cx="12" cy="12" r="3" />
// // // //                     </svg>
// // // //                     <svg
// // // //                       *ngIf="showPassword"
// // // //                       viewBox="0 0 24 24"
// // // //                       fill="none"
// // // //                       stroke="currentColor"
// // // //                       stroke-width="2"
// // // //                       stroke-linecap="round"
// // // //                       stroke-linejoin="round"
// // // //                     >
// // // //                       <path d="M3 3l18 18" />
// // // //                       <path
// // // //                         d="M10.6 6.1A10.8 10.8 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3.2 4.1M6.5 6.9C3.7 8.7 2 12 2 12s3.6 7 10 7a10 10 0 0 0 4-.8"
// // // //                       />
// // // //                       <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" />
// // // //                     </svg>
// // // //                   </button>
// // // //                 </div>
// // // //                 <div class="caps-warning" *ngIf="capsLock">Caps Lock is on</div>
// // // //               </div>

// // // //               <!-- Submit Button -->
// // // //               <button type="submit" class="submit-btn" [disabled]="loading">
// // // //                 <span class="spinner" *ngIf="loading"></span>
// // // //                 <ng-container *ngIf="!loading">
// // // //                   Sign in
// // // //                   <svg
// // // //                     viewBox="0 0 24 24"
// // // //                     fill="none"
// // // //                     stroke="currentColor"
// // // //                     stroke-width="2"
// // // //                     stroke-linecap="round"
// // // //                     stroke-linejoin="round"
// // // //                   >
// // // //                     <path d="M5 12h14M12 5l7 7-7 7" />
// // // //                   </svg>
// // // //                 </ng-container>
// // // //                 <span *ngIf="loading">Signing in...</span>
// // // //               </button>
// // // //             </form>
// // // //           </div>

// // // //           <!-- Bottom Feature Bar -->
// // // //           <div class="card-footer">
// // // //             <div class="footer-item">
// // // //               <svg
// // // //                 viewBox="0 0 24 24"
// // // //                 fill="none"
// // // //                 stroke="currentColor"
// // // //                 stroke-width="2"
// // // //                 stroke-linecap="round"
// // // //                 stroke-linejoin="round"
// // // //               >
// // // //                 <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
// // // //                 <path d="M7 11V7a5 5 0 0 1 10 0v4" />
// // // //               </svg>
// // // //               <span>Encrypted sign-in</span>
// // // //             </div>
// // // //             <div class="footer-item">
// // // //               <svg
// // // //                 viewBox="0 0 24 24"
// // // //                 fill="none"
// // // //                 stroke="currentColor"
// // // //                 stroke-width="2"
// // // //                 stroke-linecap="round"
// // // //                 stroke-linejoin="round"
// // // //               >
// // // //                 <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
// // // //               </svg>
// // // //               <span>Role-based access</span>
// // // //             </div>
// // // //             <div class="footer-item">
// // // //               <svg
// // // //                 viewBox="0 0 24 24"
// // // //                 fill="none"
// // // //                 stroke="currentColor"
// // // //                 stroke-width="2"
// // // //                 stroke-linecap="round"
// // // //                 stroke-linejoin="round"
// // // //               >
// // // //                 <rect x="4" y="4" width="16" height="16" rx="2" ry="2" />
// // // //                 <path
// // // //                   d="M9 9h6v6H9zM4 9h2M18 9h2M4 15h2M18 15h2M9 4v2M15 4v2M9 18v2M15 18v2"
// // // //                 />
// // // //               </svg>
// // // //               <span>Company-level data</span>
// // // //             </div>
// // // //           </div>
// // // //         </div>
// // // //       </main>
// // // //     </div>
// // // //   `,
// // // // })
// // // // export class LoginComponent {
// // // //   // Logo used in the brand panel (saved locally in this file)
// // // //   logoSrc = LOGIN_LOGO;

// // // //   email = '';
// // // //   password = '';
// // // //   error = '';
// // // //   loading = false;
// // // //   showPassword = false;
// // // //   capsLock = false;

// // // //   constructor(
// // // //     private auth: AuthService,
// // // //     private router: Router,
// // // //     private toast: ToastService,
// // // //   ) {}

// // // //   checkCaps(event: KeyboardEvent): void {
// // // //     this.capsLock =
// // // //       !!event.getModifierState && event.getModifierState('CapsLock');
// // // //   }

// // // //   submit(): void {
// // // //     if (!this.email || !this.password) return;
// // // //     this.loading = true;
// // // //     this.error = '';
// // // //     this.auth.login(this.email, this.password).subscribe({
// // // //       next: () => {
// // // //         this.loading = false;
// // // //         this.router.navigate(['/dashboard']);
// // // //       },
// // // //       error: (err) => {
// // // //         this.loading = false;
// // // //         this.error =
// // // //           err?.error?.message || 'Invalid email or password. Please try again.';
// // // //       },
// // // //     });
// // // //   }

// // // //   forgot(): void {
// // // //     this.toast.error(
// // // //       'Password reset is not wired to email in this build. Use the demo credentials shown below.',
// // // //     );
// // // //   }
// // // // }

// // // import { Component } from '@angular/core';
// // // import { CommonModule } from '@angular/common';
// // // import { FormsModule } from '@angular/forms';
// // // import { Router } from '@angular/router';
// // // import { AuthService } from '../../services/auth.service';
// // // import { ToastService } from '../../services/toast.service';
// // // // Company logo, saved right here in this file (same method as the invoice component).
// // // const LOGIN_LOGO =
// // //   'data:image/png;base64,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';

// // // @Component({
// // //   selector: 'app-login',
// // //   standalone: true,
// // //   imports: [CommonModule, FormsModule],
// // //   styles: [
// // //     `
// // //       :host {
// // //         display: block;
// // //         font-family:
// // //           'Inter',
// // //           -apple-system,
// // //           BlinkMacSystemFont,
// // //           'Segoe UI',
// // //           Roboto,
// // //           Helvetica,
// // //           Arial,
// // //           sans-serif;
// // //       }

// // //       /* ===== Layout ===== */
// // //       .login-screen {
// // //         min-height: 100vh;
// // //         display: grid;
// // //         grid-template-columns: 1.1fr 1fr;
// // //       }

// // //       /* ===== LEFT: Brand Side (Kept as you liked it) ===== */
// // //       .brand-side {
// // //         position: relative;
// // //         display: flex;
// // //         flex-direction: column;
// // //         justify-content: space-between;
// // //         padding: 56px 64px;
// // //         color: #ffffff;
// // //         overflow: hidden;
// // //         background:
// // //           linear-gradient(rgba(10, 20, 35, 0.88), rgba(10, 20, 35, 0.96)),
// // //           url('https://cdn.salla.sa/dPpwa/301720f3-8a11-48a5-87ea-26347b1b9926-1000x1000-UGhkF1JPJPJi0T7TS6X6Y8C0rhq9LA8laF9bF9Vm.jpg')
// // //             center / cover no-repeat;
// // //       }

// // //       .brand-top {
// // //         display: flex;
// // //         align-items: center;
// // //         gap: 16px;
// // //         z-index: 2;
// // //       }

// // //       /* CHANGED: replaces the old circular "STS" .mark with the real company logo */
// // //       .brand-logo {
// // //         height: 52px;
// // //         width: auto;
// // //         flex-shrink: 0;
// // //         object-fit: contain;
// // //         background: #ffffff;
// // //         border-radius: 10px;
// // //         padding: 4px 8px;
// // //         display: block;
// // //       }

// // //       .brand-name {
// // //         margin: 0;
// // //         font-family: var(--font-display, sans-serif);
// // //         font-size: 24px;
// // //         font-weight: 700;
// // //         letter-spacing: 0.2px;
// // //         line-height: 1.2;
// // //       }

// // //       .brand-tag {
// // //         margin: 6px 0 0;
// // //         font-size: 11px;
// // //         letter-spacing: 0.8px;
// // //         text-transform: uppercase;
// // //         color: #9ca3af;
// // //       }

// // //       .brand-middle {
// // //         margin: 48px 0;
// // //         z-index: 2;
// // //       }

// // //       .headline {
// // //         margin: 0 0 16px;
// // //         max-width: 480px;
// // //         font-family: var(--font-display, sans-serif);
// // //         font-size: 38px;
// // //         line-height: 1.2;
// // //         font-weight: 700;
// // //       }

// // //       .headline em {
// // //         font-style: normal;
// // //         color: #d4a84b;
// // //       }

// // //       .lead {
// // //         margin: 0 0 36px;
// // //         max-width: 460px;
// // //         font-size: 15px;
// // //         line-height: 1.6;
// // //         color: #d1d5db;
// // //       }

// // //       .features {
// // //         list-style: none;
// // //         margin: 0;
// // //         padding: 0;
// // //         display: grid;
// // //         gap: 14px;
// // //         max-width: 480px;
// // //       }

// // //       .features li {
// // //         display: flex;
// // //         align-items: center;
// // //         gap: 14px;
// // //         padding: 14px 18px;
// // //         font-size: 14px;
// // //         font-weight: 500;
// // //         background: rgba(15, 25, 40, 0.7);
// // //         border: 1px solid rgba(255, 255, 255, 0.08);
// // //         border-left: 3px solid #d4a84b;
// // //         border-radius: 8px;
// // //         backdrop-filter: blur(8px);
// // //         opacity: 0;
// // //         transform: translateX(-10px);
// // //         animation: slide-in 0.55s ease forwards;
// // //       }

// // //       .features li:nth-child(2) {
// // //         animation-delay: 0.1s;
// // //         border-left-color: #4ade80;
// // //       }
// // //       .features li:nth-child(3) {
// // //         animation-delay: 0.2s;
// // //       }
// // //       .features li:nth-child(4) {
// // //         animation-delay: 0.3s;
// // //         border-left-color: #4ade80;
// // //       }

// // //       .features svg {
// // //         width: 20px;
// // //         height: 20px;
// // //         flex-shrink: 0;
// // //         color: #d4a84b;
// // //       }
// // //       .features li:nth-child(even) svg {
// // //         color: #4ade80;
// // //       }

// // //       @keyframes slide-in {
// // //         to {
// // //           opacity: 1;
// // //           transform: none;
// // //         }
// // //       }

// // //       .brand-bottom {
// // //         display: flex;
// // //         align-items: center;
// // //         gap: 12px;
// // //         font-size: 12px;
// // //         color: #9ca3af;
// // //         z-index: 2;
// // //       }

// // //       .brand-bottom::before {
// // //         content: '';
// // //         width: 28px;
// // //         height: 4px;
// // //         background: repeating-linear-gradient(
// // //           90deg,
// // //           #d4a84b 0 7px,
// // //           transparent 7px 12px
// // //         );
// // //       }

// // //       /* ===== RIGHT: Modern Form Side (Based on your screenshot) ===== */
// // //       .form-side {
// // //         display: flex;
// // //         align-items: center;
// // //         justify-content: center;
// // //         padding: 40px 20px;
// // //         /* Subtle grid pattern background */
// // //         background-color: #f4f6fb;
// // //         background-image:
// // //           linear-gradient(rgba(255, 255, 255, 0.6) 1px, transparent 1px),
// // //           linear-gradient(90deg, rgba(255, 255, 255, 0.6) 1px, transparent 1px);
// // //         background-size: 40px 40px;
// // //         background-position: center;
// // //       }

// // //       .form-card {
// // //         width: 100%;
// // //         max-width: 460px;
// // //         background: #ffffff;
// // //         border-radius: 20px;
// // //         box-shadow:
// // //           0 20px 40px -10px rgba(0, 0, 0, 0.05),
// // //           0 0 20px rgba(0, 0, 0, 0.02);
// // //         overflow: hidden;
// // //         border: 1px solid #eef2f6;
// // //         animation: rise 0.5s cubic-bezier(0.2, 0.8, 0.2, 1) both;
// // //       }

// // //       /* Top gradient line */
// // //       .card-top-bar {
// // //         height: 6px;
// // //         background: linear-gradient(90deg, #6366f1, #3b82f6, #10b981);
// // //       }

// // //       .card-content {
// // //         padding: 40px 40px 32px;
// // //       }

// // //       @keyframes rise {
// // //         from {
// // //           opacity: 0;
// // //           transform: translateY(20px);
// // //         }
// // //         to {
// // //           opacity: 1;
// // //           transform: none;
// // //         }
// // //       }

// // //       /* Badge */
// // //       .secure-badge {
// // //         display: inline-flex;
// // //         align-items: center;
// // //         gap: 6px;
// // //         padding: 6px 12px;
// // //         background: #ecfdf5;
// // //         color: #059669;
// // //         font-size: 12px;
// // //         font-weight: 600;
// // //         border-radius: 20px;
// // //         margin-bottom: 24px;
// // //         border: 1px solid #d1fae5;
// // //       }
// // //       .secure-badge svg {
// // //         width: 14px;
// // //         height: 14px;
// // //       }

// // //       .card-content h2 {
// // //         margin: 0 0 8px;
// // //         font-size: 32px;
// // //         font-weight: 800;
// // //         color: #111827;
// // //         letter-spacing: -0.5px;
// // //       }

// // //       .card-content .sub {
// // //         margin: 0 0 32px;
// // //         font-size: 14px;
// // //         color: #6b7280;
// // //         line-height: 1.5;
// // //       }

// // //       /* Error Message */
// // //       .login-error {
// // //         display: flex;
// // //         gap: 10px;
// // //         align-items: flex-start;
// // //         margin-bottom: 24px;
// // //         padding: 14px;
// // //         font-size: 13px;
// // //         color: #b91c1c;
// // //         background: #fef2f2;
// // //         border: 1px solid #fecaca;
// // //         border-radius: 10px;
// // //         animation: shake 0.4s;
// // //       }
// // //       @keyframes shake {
// // //         20%,
// // //         60% {
// // //           transform: translateX(-5px);
// // //         }
// // //         40%,
// // //         80% {
// // //           transform: translateX(5px);
// // //         }
// // //       }

// // //       /* Form Fields */
// // //       .form-group {
// // //         margin-bottom: 24px;
// // //       }

// // //       .label-row {
// // //         display: flex;
// // //         justify-content: space-between;
// // //         align-items: center;
// // //         margin-bottom: 8px;
// // //       }

// // //       .form-group label {
// // //         display: block;
// // //         font-size: 14px;
// // //         font-weight: 600;
// // //         color: #111827;
// // //       }

// // //       .forgot-link {
// // //         font-size: 13px;
// // //         font-weight: 600;
// // //         color: #6366f1;
// // //         text-decoration: none;
// // //         cursor: pointer;
// // //         transition: color 0.2s;
// // //       }
// // //       .forgot-link:hover {
// // //         color: #4f46e5;
// // //         text-decoration: underline;
// // //       }

// // //       .input-wrapper {
// // //         position: relative;
// // //         display: flex;
// // //         align-items: center;
// // //       }

// // //       .input-icon-box {
// // //         position: absolute;
// // //         left: 12px;
// // //         width: 32px;
// // //         height: 32px;
// // //         background: #eef2ff;
// // //         border-radius: 8px;
// // //         display: flex;
// // //         align-items: center;
// // //         justify-content: center;
// // //         color: #6366f1;
// // //         pointer-events: none;
// // //         transition: all 0.2s;
// // //       }
// // //       .input-icon-box svg {
// // //         width: 18px;
// // //         height: 18px;
// // //       }

// // //       .input-wrapper input {
// // //         width: 100%;
// // //         padding: 14px 14px 14px 56px;
// // //         border: 1.5px solid #e5e7eb;
// // //         border-radius: 12px;
// // //         background: #ffffff;
// // //         color: #111827;
// // //         font-size: 14px;
// // //         font-weight: 500;
// // //         outline: none;
// // //         transition: all 0.2s ease;
// // //       }

// // //       .input-wrapper input::placeholder {
// // //         color: #9ca3af;
// // //         font-weight: 400;
// // //       }

// // //       /* Focus State */
// // //       .input-wrapper input:focus {
// // //         border-color: #6366f1;
// // //         box-shadow: 0 0 0 4px rgba(99, 102, 241, 0.1);
// // //       }

// // //       .input-wrapper input:focus + .input-icon-box {
// // //         background: #6366f1;
// // //         color: #ffffff;
// // //       }

// // //       .eye-btn {
// // //         position: absolute;
// // //         right: 12px;
// // //         background: transparent;
// // //         border: none;
// // //         color: #9ca3af;
// // //         cursor: pointer;
// // //         padding: 4px;
// // //         display: flex;
// // //         align-items: center;
// // //         justify-content: center;
// // //         border-radius: 6px;
// // //         transition: color 0.2s;
// // //       }
// // //       .eye-btn:hover {
// // //         color: #4b5563;
// // //       }
// // //       .eye-btn svg {
// // //         width: 20px;
// // //         height: 20px;
// // //       }

// // //       .caps-warning {
// // //         margin-top: 6px;
// // //         font-size: 12px;
// // //         color: #d97706;
// // //         font-weight: 500;
// // //       }

// // //       /* Submit Button */
// // //       .submit-btn {
// // //         width: 100%;
// // //         padding: 16px;
// // //         background: #6366f1; /* Indigo */
// // //         color: #ffffff;
// // //         border: none;
// // //         border-radius: 12px;
// // //         font-size: 15px;
// // //         font-weight: 600;
// // //         cursor: pointer;
// // //         display: flex;
// // //         align-items: center;
// // //         justify-content: center;
// // //         gap: 8px;
// // //         transition: all 0.2s ease;
// // //         box-shadow: 0 4px 12px rgba(99, 102, 241, 0.3);
// // //         margin-top: 8px;
// // //       }

// // //       .submit-btn:hover:not(:disabled) {
// // //         background: #4f46e5;
// // //         transform: translateY(-2px);
// // //         box-shadow: 0 6px 16px rgba(99, 102, 241, 0.4);
// // //       }

// // //       .submit-btn:active:not(:disabled) {
// // //         transform: translateY(0);
// // //       }

// // //       .submit-btn:disabled {
// // //         opacity: 0.7;
// // //         cursor: not-allowed;
// // //         background: #9ca3af;
// // //         box-shadow: none;
// // //       }

// // //       .submit-btn svg {
// // //         width: 18px;
// // //         height: 18px;
// // //       }

// // //       .spinner {
// // //         width: 18px;
// // //         height: 18px;
// // //         border: 2px solid rgba(255, 255, 255, 0.3);
// // //         border-top-color: #ffffff;
// // //         border-radius: 50%;
// // //         animation: spin 0.7s linear infinite;
// // //       }
// // //       @keyframes spin {
// // //         to {
// // //           transform: rotate(360deg);
// // //         }
// // //       }

// // //       /* Bottom Features Footer */
// // //       .card-footer {
// // //         display: grid;
// // //         grid-template-columns: repeat(3, 1fr);
// // //         background: #f9fafb;
// // //         border-top: 1px solid #eef2f6;
// // //       }

// // //       .footer-item {
// // //         display: flex;
// // //         flex-direction: column;
// // //         align-items: center;
// // //         justify-content: center;
// // //         padding: 20px 10px;
// // //         gap: 8px;
// // //         text-align: center;
// // //       }

// // //       .footer-item:not(:last-child) {
// // //         border-right: 1px solid #eef2f6;
// // //       }

// // //       .footer-item svg {
// // //         width: 20px;
// // //         height: 20px;
// // //         color: #6366f1;
// // //       }

// // //       .footer-item span {
// // //         font-size: 11px;
// // //         font-weight: 500;
// // //         color: #6b7280;
// // //       }

// // //       /* ===== Responsive ===== */
// // //       @media (max-width: 900px) {
// // //         .login-screen {
// // //           grid-template-columns: 1fr;
// // //           grid-template-rows: auto 1fr;
// // //         }
// // //         .brand-side {
// // //           padding: 40px 24px;
// // //           min-height: 220px;
// // //         }
// // //         .brand-middle,
// // //         .brand-bottom {
// // //           display: none;
// // //         }
// // //         .form-side {
// // //           padding: 24px 16px;
// // //           align-items: flex-start;
// // //         }
// // //         .card-content {
// // //           padding: 32px 24px 24px;
// // //         }
// // //       }

// // //       @media (prefers-reduced-motion: reduce) {
// // //         .features li,
// // //         .form-card,
// // //         .login-error {
// // //           animation: none;
// // //         }
// // //       }
// // //     `,
// // //   ],
// // //   template: `
// // //     <div class="login-screen">
// // //       <!-- LEFT: business brand panel -->
// // //       <aside class="brand-side">
// // //         <!-- CHANGED: real company logo + "Tanveer Industries" title -->
// // //         <div class="brand-top">
// // //           <img class="brand-logo" [src]="logoSrc" alt="Tanveer Industries" />
// // //           <div>
// // //             <h1 class="brand-name">Tanveer Industries</h1>
// // //             <p class="brand-tag">Factory Billing &amp; Customer Management</p>
// // //           </div>
// // //         </div>

// // //         <div class="brand-middle">
// // //           <h2 class="headline">
// // //             Every bill, payment and balance — <em>in one ledger.</em>
// // //           </h2>
// // //           <p class="lead">
// // //             Manage customer accounts, create and track bills, record payments
// // //             and keep your monthly statements accurate and up to date.
// // //           </p>
// // //           <ul class="features">
// // //             <li>
// // //               <svg
// // //                 viewBox="0 0 24 24"
// // //                 fill="none"
// // //                 stroke="currentColor"
// // //                 stroke-width="2"
// // //                 stroke-linecap="round"
// // //                 stroke-linejoin="round"
// // //               >
// // //                 <path d="M6 3h9l4 4v14H6z" />
// // //                 <path d="M14 3v5h5M9 13h7M9 17h7" />
// // //               </svg>
// // //               Bills &amp; invoices
// // //             </li>
// // //             <li>
// // //               <svg
// // //                 viewBox="0 0 24 24"
// // //                 fill="none"
// // //                 stroke="currentColor"
// // //                 stroke-width="2"
// // //                 stroke-linecap="round"
// // //                 stroke-linejoin="round"
// // //               >
// // //                 <circle cx="9" cy="8" r="3.5" />
// // //                 <path
// // //                   d="M2.5 20a6.5 6.5 0 0 1 13 0M16 5a3.5 3.5 0 0 1 0 7M18 14.5a6.5 6.5 0 0 1 3.5 5.5"
// // //                 />
// // //               </svg>
// // //               Customer accounts &amp; ledger
// // //             </li>
// // //             <li>
// // //               <svg
// // //                 viewBox="0 0 24 24"
// // //                 fill="none"
// // //                 stroke="currentColor"
// // //                 stroke-width="2"
// // //                 stroke-linecap="round"
// // //                 stroke-linejoin="round"
// // //               >
// // //                 <rect x="2.5" y="6" width="19" height="13" rx="2" />
// // //                 <path d="M2.5 10.5h19M6.5 15h3" />
// // //               </svg>
// // //               Payments, arrears &amp; advances
// // //             </li>
// // //             <li>
// // //               <svg
// // //                 viewBox="0 0 24 24"
// // //                 fill="none"
// // //                 stroke="currentColor"
// // //                 stroke-width="2"
// // //                 stroke-linecap="round"
// // //                 stroke-linejoin="round"
// // //               >
// // //                 <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
// // //               </svg>
// // //               Monthly statements &amp; reports
// // //             </li>
// // //           </ul>
// // //         </div>

// // //         <div class="brand-bottom">Authorised administrators only</div>
// // //       </aside>

// // //       <!-- RIGHT: Modern Form Side -->
// // //       <main class="form-side">
// // //         <div class="form-card">
// // //           <!-- Top Gradient Border -->
// // //           <div class="card-top-bar"></div>

// // //           <div class="card-content">
// // //             <!-- Secure Badge -->
// // //             <div class="secure-badge">
// // //               <svg
// // //                 viewBox="0 0 24 24"
// // //                 fill="none"
// // //                 stroke="currentColor"
// // //                 stroke-width="2.5"
// // //                 stroke-linecap="round"
// // //                 stroke-linejoin="round"
// // //               >
// // //                 <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
// // //                 <path d="m9 12 2 2 4-4" />
// // //               </svg>
// // //               Secure sign-in
// // //             </div>

// // //             <h2>Welcome back</h2>
// // //             <p class="sub">Enter your credentials to access your workspace.</p>

// // //             <div class="login-error" role="alert" *ngIf="error">
// // //               <span>⚠</span><span>{{ error }}</span>
// // //             </div>

// // //             <form (ngSubmit)="submit()">
// // //               <!-- Email Field -->
// // //               <div class="form-group">
// // //                 <label for="login-email">Email address</label>
// // //                 <div class="input-wrapper">
// // //                   <div class="input-icon-box">
// // //                     <svg
// // //                       viewBox="0 0 24 24"
// // //                       fill="none"
// // //                       stroke="currentColor"
// // //                       stroke-width="2"
// // //                       stroke-linecap="round"
// // //                       stroke-linejoin="round"
// // //                     >
// // //                       <rect x="3" y="5" width="18" height="14" rx="2" />
// // //                       <path d="m3 7 9 6 9-6" />
// // //                     </svg>
// // //                   </div>
// // //                   <input
// // //                     id="login-email"
// // //                     type="email"
// // //                     [(ngModel)]="email"
// // //                     name="email"
// // //                     placeholder="you@company.com"
// // //                     autocomplete="username"
// // //                     required
// // //                   />
// // //                 </div>
// // //               </div>

// // //               <!-- Password Field -->
// // //               <div class="form-group">
// // //                 <div class="label-row">
// // //                   <label for="login-password">Password</label>
// // //                   <!-- <a class="forgot-link" (click)="forgot()">Forgot password?</a> -->
// // //                 </div>
// // //                 <div class="input-wrapper">
// // //                   <div class="input-icon-box">
// // //                     <svg
// // //                       viewBox="0 0 24 24"
// // //                       fill="none"
// // //                       stroke="currentColor"
// // //                       stroke-width="2"
// // //                       stroke-linecap="round"
// // //                       stroke-linejoin="round"
// // //                     >
// // //                       <rect x="4" y="11" width="16" height="10" rx="2" />
// // //                       <path d="M8 11V7a4 4 0 0 1 8 0v4" />
// // //                     </svg>
// // //                   </div>
// // //                   <input
// // //                     id="login-password"
// // //                     [type]="showPassword ? 'text' : 'password'"
// // //                     [(ngModel)]="password"
// // //                     name="password"
// // //                     placeholder="Enter your password"
// // //                     autocomplete="current-password"
// // //                     (keydown)="checkCaps($event)"
// // //                     (keyup)="checkCaps($event)"
// // //                     (blur)="capsLock = false"
// // //                     required
// // //                   />
// // //                   <button
// // //                     type="button"
// // //                     class="eye-btn"
// // //                     (click)="showPassword = !showPassword"
// // //                     [attr.aria-label]="
// // //                       showPassword ? 'Hide password' : 'Show password'
// // //                     "
// // //                   >
// // //                     <svg
// // //                       *ngIf="!showPassword"
// // //                       viewBox="0 0 24 24"
// // //                       fill="none"
// // //                       stroke="currentColor"
// // //                       stroke-width="2"
// // //                       stroke-linecap="round"
// // //                       stroke-linejoin="round"
// // //                     >
// // //                       <path
// // //                         d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"
// // //                       />
// // //                       <circle cx="12" cy="12" r="3" />
// // //                     </svg>
// // //                     <svg
// // //                       *ngIf="showPassword"
// // //                       viewBox="0 0 24 24"
// // //                       fill="none"
// // //                       stroke="currentColor"
// // //                       stroke-width="2"
// // //                       stroke-linecap="round"
// // //                       stroke-linejoin="round"
// // //                     >
// // //                       <path d="M3 3l18 18" />
// // //                       <path
// // //                         d="M10.6 6.1A10.8 10.8 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3.2 4.1M6.5 6.9C3.7 8.7 2 12 2 12s3.6 7 10 7a10 10 0 0 0 4-.8"
// // //                       />
// // //                       <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" />
// // //                     </svg>
// // //                   </button>
// // //                 </div>
// // //                 <div class="caps-warning" *ngIf="capsLock">Caps Lock is on</div>
// // //               </div>

// // //               <!-- Submit Button -->
// // //               <button type="submit" class="submit-btn" [disabled]="loading">
// // //                 <span class="spinner" *ngIf="loading"></span>
// // //                 <ng-container *ngIf="!loading">
// // //                   Sign in
// // //                   <svg
// // //                     viewBox="0 0 24 24"
// // //                     fill="none"
// // //                     stroke="currentColor"
// // //                     stroke-width="2"
// // //                     stroke-linecap="round"
// // //                     stroke-linejoin="round"
// // //                   >
// // //                     <path d="M5 12h14M12 5l7 7-7 7" />
// // //                   </svg>
// // //                 </ng-container>
// // //                 <span *ngIf="loading">Signing in...</span>
// // //               </button>
// // //             </form>
// // //           </div>

// // //           <!-- Bottom Feature Bar -->
// // //           <div class="card-footer">
// // //             <div class="footer-item">
// // //               <svg
// // //                 viewBox="0 0 24 24"
// // //                 fill="none"
// // //                 stroke="currentColor"
// // //                 stroke-width="2"
// // //                 stroke-linecap="round"
// // //                 stroke-linejoin="round"
// // //               >
// // //                 <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
// // //                 <path d="M7 11V7a5 5 0 0 1 10 0v4" />
// // //               </svg>
// // //               <span>Encrypted sign-in</span>
// // //             </div>
// // //             <div class="footer-item">
// // //               <svg
// // //                 viewBox="0 0 24 24"
// // //                 fill="none"
// // //                 stroke="currentColor"
// // //                 stroke-width="2"
// // //                 stroke-linecap="round"
// // //                 stroke-linejoin="round"
// // //               >
// // //                 <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
// // //               </svg>
// // //               <span>Role-based access</span>
// // //             </div>
// // //             <div class="footer-item">
// // //               <svg
// // //                 viewBox="0 0 24 24"
// // //                 fill="none"
// // //                 stroke="currentColor"
// // //                 stroke-width="2"
// // //                 stroke-linecap="round"
// // //                 stroke-linejoin="round"
// // //               >
// // //                 <rect x="4" y="4" width="16" height="16" rx="2" ry="2" />
// // //                 <path
// // //                   d="M9 9h6v6H9zM4 9h2M18 9h2M4 15h2M18 15h2M9 4v2M15 4v2M9 18v2M15 18v2"
// // //                 />
// // //               </svg>
// // //               <span>Company-level data</span>
// // //             </div>
// // //           </div>
// // //         </div>
// // //       </main>
// // //     </div>
// // //   `,
// // // })
// // // export class LoginComponent {
// // //   // Logo used in the brand panel (saved locally in this file)
// // //   logoSrc = LOGIN_LOGO;

// // //   email = '';
// // //   password = '';
// // //   error = '';
// // //   loading = false;
// // //   showPassword = false;
// // //   capsLock = false;

// // //   constructor(
// // //     private auth: AuthService,
// // //     private router: Router,
// // //     private toast: ToastService,
// // //   ) {}

// // //   checkCaps(event: KeyboardEvent): void {
// // //     this.capsLock =
// // //       !!event.getModifierState && event.getModifierState('CapsLock');
// // //   }

// // //   submit(): void {
// // //     if (!this.email || !this.password) return;
// // //     this.loading = true;
// // //     this.error = '';
// // //     this.auth.login(this.email, this.password).subscribe({
// // //       next: () => {
// // //         this.loading = false;
// // //         this.router.navigate(['/dashboard']);
// // //       },
// // //       error: (err) => {
// // //         this.loading = false;
// // //         this.error =
// // //           err?.error?.message || 'Invalid email or password. Please try again.';
// // //       },
// // //     });
// // //   }

// // //   forgot(): void {
// // //     this.toast.error(
// // //       'Password reset is not wired to email in this build. Use the demo credentials shown below.',
// // //     );
// // //   }
// // // }
// // import { Component } from '@angular/core';
// // import { CommonModule } from '@angular/common';
// // import { FormsModule } from '@angular/forms';
// // import { Router } from '@angular/router';
// // import { AuthService } from '../../services/auth.service';
// // import { ToastService } from '../../services/toast.service';
// // // Company logo, saved right here in this file (same method as the invoice component).
// // const LOGIN_LOGO =
// //   'data:image/png;base64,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';

// // @Component({
// //   selector: 'app-login',
// //   standalone: true,
// //   imports: [CommonModule, FormsModule],
// //   styles: [
// //     `
// //       :host {
// //         display: block;
// //         font-family:
// //           'Inter',
// //           -apple-system,
// //           BlinkMacSystemFont,
// //           'Segoe UI',
// //           Roboto,
// //           Helvetica,
// //           Arial,
// //           sans-serif;
// //       }

// //       /* ===== Layout ===== */
// //       .login-screen {
// //         min-height: 100vh;
// //         display: grid;
// //         grid-template-columns: 1.1fr 1fr;
// //       }

// //       /* ===== LEFT: Brand Side (Kept as you liked it) ===== */
// //       .brand-side {
// //         position: relative;
// //         display: flex;
// //         flex-direction: column;
// //         justify-content: space-between;
// //         padding: 56px 64px;
// //         color: #ffffff;
// //         overflow: hidden;
// //         background:
// //           linear-gradient(rgba(10, 20, 35, 0.88), rgba(10, 20, 35, 0.96)),
// //           url('https://cdn.salla.sa/dPpwa/301720f3-8a11-48a5-87ea-26347b1b9926-1000x1000-UGhkF1JPJPJi0T7TS6X6Y8C0rhq9LA8laF9bF9Vm.jpg')
// //             center / cover no-repeat;
// //       }

// //       .brand-top {
// //         display: flex;
// //         align-items: center;
// //         gap: 18px;
// //         z-index: 2;
// //       }

// //       /* CHANGED: replaces the old circular "STS" .mark with the real company logo */
// //       .brand-logo {
// //         height: 64px;
// //         width: auto;
// //         flex-shrink: 0;
// //         object-fit: contain;
// //         background: transparent;
// //         display: block;
// //         filter: drop-shadow(0 6px 14px rgba(0, 0, 0, 0.45));
// //       }

// //       /* Same look as the invoice header: clean Apple-style bold title */
// //       .brand-name {
// //         margin: 0;
// //         font-family:
// //           -apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Inter',
// //           'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
// //         font-size: 28px;
// //         font-weight: 700;
// //         letter-spacing: -0.01em;
// //         text-transform: uppercase;
// //         line-height: 1.1;
// //         color: #ffffff;
// //       }

// //       .brand-tag {
// //         margin: 8px 0 0;
// //         font-family:
// //           -apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Inter', 'Segoe UI',
// //           Roboto, Helvetica, Arial, sans-serif;
// //         font-size: 11px;
// //         font-weight: 500;
// //         letter-spacing: 1px;
// //         text-transform: uppercase;
// //         color: #9ca3af;
// //       }

// //       .brand-middle {
// //         margin: 48px 0;
// //         z-index: 2;
// //       }

// //       .headline {
// //         margin: 0 0 16px;
// //         max-width: 480px;
// //         font-family: var(--font-display, sans-serif);
// //         font-size: 38px;
// //         line-height: 1.2;
// //         font-weight: 700;
// //       }

// //       .headline em {
// //         font-style: normal;
// //         color: #d4a84b;
// //       }

// //       .lead {
// //         margin: 0 0 36px;
// //         max-width: 460px;
// //         font-size: 15px;
// //         line-height: 1.6;
// //         color: #d1d5db;
// //       }

// //       .features {
// //         list-style: none;
// //         margin: 0;
// //         padding: 0;
// //         display: grid;
// //         gap: 14px;
// //         max-width: 480px;
// //       }

// //       .features li {
// //         display: flex;
// //         align-items: center;
// //         gap: 14px;
// //         padding: 14px 18px;
// //         font-size: 14px;
// //         font-weight: 500;
// //         background: rgba(15, 25, 40, 0.7);
// //         border: 1px solid rgba(255, 255, 255, 0.08);
// //         border-left: 3px solid #d4a84b;
// //         border-radius: 8px;
// //         backdrop-filter: blur(8px);
// //         opacity: 0;
// //         transform: translateX(-10px);
// //         animation: slide-in 0.55s ease forwards;
// //       }

// //       .features li:nth-child(2) {
// //         animation-delay: 0.1s;
// //         border-left-color: #4ade80;
// //       }
// //       .features li:nth-child(3) {
// //         animation-delay: 0.2s;
// //       }
// //       .features li:nth-child(4) {
// //         animation-delay: 0.3s;
// //         border-left-color: #4ade80;
// //       }

// //       .features svg {
// //         width: 20px;
// //         height: 20px;
// //         flex-shrink: 0;
// //         color: #d4a84b;
// //       }
// //       .features li:nth-child(even) svg {
// //         color: #4ade80;
// //       }

// //       @keyframes slide-in {
// //         to {
// //           opacity: 1;
// //           transform: none;
// //         }
// //       }

// //       .brand-bottom {
// //         display: flex;
// //         align-items: center;
// //         gap: 12px;
// //         font-size: 12px;
// //         color: #9ca3af;
// //         z-index: 2;
// //       }

// //       .brand-bottom::before {
// //         content: '';
// //         width: 28px;
// //         height: 4px;
// //         background: repeating-linear-gradient(
// //           90deg,
// //           #d4a84b 0 7px,
// //           transparent 7px 12px
// //         );
// //       }

// //       /* ===== RIGHT: Modern Form Side (Based on your screenshot) ===== */
// //       .form-side {
// //         display: flex;
// //         align-items: center;
// //         justify-content: center;
// //         padding: 40px 20px;
// //         /* Subtle grid pattern background */
// //         background-color: #f4f6fb;
// //         background-image:
// //           linear-gradient(rgba(255, 255, 255, 0.6) 1px, transparent 1px),
// //           linear-gradient(90deg, rgba(255, 255, 255, 0.6) 1px, transparent 1px);
// //         background-size: 40px 40px;
// //         background-position: center;
// //       }

// //       .form-card {
// //         width: 100%;
// //         max-width: 460px;
// //         background: #ffffff;
// //         border-radius: 20px;
// //         box-shadow:
// //           0 20px 40px -10px rgba(0, 0, 0, 0.05),
// //           0 0 20px rgba(0, 0, 0, 0.02);
// //         overflow: hidden;
// //         border: 1px solid #eef2f6;
// //         animation: rise 0.5s cubic-bezier(0.2, 0.8, 0.2, 1) both;
// //       }

// //       /* Top gradient line */
// //       .card-top-bar {
// //         height: 6px;
// //         background: linear-gradient(90deg, #6366f1, #3b82f6, #10b981);
// //       }

// //       .card-content {
// //         padding: 40px 40px 32px;
// //       }

// //       @keyframes rise {
// //         from {
// //           opacity: 0;
// //           transform: translateY(20px);
// //         }
// //         to {
// //           opacity: 1;
// //           transform: none;
// //         }
// //       }

// //       /* Badge */
// //       .secure-badge {
// //         display: inline-flex;
// //         align-items: center;
// //         gap: 6px;
// //         padding: 6px 12px;
// //         background: #ecfdf5;
// //         color: #059669;
// //         font-size: 12px;
// //         font-weight: 600;
// //         border-radius: 20px;
// //         margin-bottom: 24px;
// //         border: 1px solid #d1fae5;
// //       }
// //       .secure-badge svg {
// //         width: 14px;
// //         height: 14px;
// //       }

// //       .card-content h2 {
// //         margin: 0 0 8px;
// //         font-size: 32px;
// //         font-weight: 800;
// //         color: #111827;
// //         letter-spacing: -0.5px;
// //       }

// //       .card-content .sub {
// //         margin: 0 0 32px;
// //         font-size: 14px;
// //         color: #6b7280;
// //         line-height: 1.5;
// //       }

// //       /* Error Message */
// //       .login-error {
// //         display: flex;
// //         gap: 10px;
// //         align-items: flex-start;
// //         margin-bottom: 24px;
// //         padding: 14px;
// //         font-size: 13px;
// //         color: #b91c1c;
// //         background: #fef2f2;
// //         border: 1px solid #fecaca;
// //         border-radius: 10px;
// //         animation: shake 0.4s;
// //       }
// //       @keyframes shake {
// //         20%,
// //         60% {
// //           transform: translateX(-5px);
// //         }
// //         40%,
// //         80% {
// //           transform: translateX(5px);
// //         }
// //       }

// //       /* Form Fields */
// //       .form-group {
// //         margin-bottom: 24px;
// //       }

// //       .label-row {
// //         display: flex;
// //         justify-content: space-between;
// //         align-items: center;
// //         margin-bottom: 8px;
// //       }

// //       .form-group label {
// //         display: block;
// //         font-size: 14px;
// //         font-weight: 600;
// //         color: #111827;
// //       }

// //       .forgot-link {
// //         font-size: 13px;
// //         font-weight: 600;
// //         color: #6366f1;
// //         text-decoration: none;
// //         cursor: pointer;
// //         transition: color 0.2s;
// //       }
// //       .forgot-link:hover {
// //         color: #4f46e5;
// //         text-decoration: underline;
// //       }

// //       .input-wrapper {
// //         position: relative;
// //         display: flex;
// //         align-items: center;
// //       }

// //       .input-icon-box {
// //         position: absolute;
// //         left: 12px;
// //         width: 32px;
// //         height: 32px;
// //         background: #eef2ff;
// //         border-radius: 8px;
// //         display: flex;
// //         align-items: center;
// //         justify-content: center;
// //         color: #6366f1;
// //         pointer-events: none;
// //         transition: all 0.2s;
// //       }
// //       .input-icon-box svg {
// //         width: 18px;
// //         height: 18px;
// //       }

// //       .input-wrapper input {
// //         width: 100%;
// //         padding: 14px 14px 14px 56px;
// //         border: 1.5px solid #e5e7eb;
// //         border-radius: 12px;
// //         background: #ffffff;
// //         color: #111827;
// //         font-size: 14px;
// //         font-weight: 500;
// //         outline: none;
// //         transition: all 0.2s ease;
// //       }

// //       .input-wrapper input::placeholder {
// //         color: #9ca3af;
// //         font-weight: 400;
// //       }

// //       /* Focus State */
// //       .input-wrapper input:focus {
// //         border-color: #6366f1;
// //         box-shadow: 0 0 0 4px rgba(99, 102, 241, 0.1);
// //       }

// //       .input-wrapper input:focus + .input-icon-box {
// //         background: #6366f1;
// //         color: #ffffff;
// //       }

// //       .eye-btn {
// //         position: absolute;
// //         right: 12px;
// //         background: transparent;
// //         border: none;
// //         color: #9ca3af;
// //         cursor: pointer;
// //         padding: 4px;
// //         display: flex;
// //         align-items: center;
// //         justify-content: center;
// //         border-radius: 6px;
// //         transition: color 0.2s;
// //       }
// //       .eye-btn:hover {
// //         color: #4b5563;
// //       }
// //       .eye-btn svg {
// //         width: 20px;
// //         height: 20px;
// //       }

// //       .caps-warning {
// //         margin-top: 6px;
// //         font-size: 12px;
// //         color: #d97706;
// //         font-weight: 500;
// //       }

// //       /* Submit Button */
// //       .submit-btn {
// //         width: 100%;
// //         padding: 16px;
// //         background: #6366f1; /* Indigo */
// //         color: #ffffff;
// //         border: none;
// //         border-radius: 12px;
// //         font-size: 15px;
// //         font-weight: 600;
// //         cursor: pointer;
// //         display: flex;
// //         align-items: center;
// //         justify-content: center;
// //         gap: 8px;
// //         transition: all 0.2s ease;
// //         box-shadow: 0 4px 12px rgba(99, 102, 241, 0.3);
// //         margin-top: 8px;
// //       }

// //       .submit-btn:hover:not(:disabled) {
// //         background: #4f46e5;
// //         transform: translateY(-2px);
// //         box-shadow: 0 6px 16px rgba(99, 102, 241, 0.4);
// //       }

// //       .submit-btn:active:not(:disabled) {
// //         transform: translateY(0);
// //       }

// //       .submit-btn:disabled {
// //         opacity: 0.7;
// //         cursor: not-allowed;
// //         background: #9ca3af;
// //         box-shadow: none;
// //       }

// //       .submit-btn svg {
// //         width: 18px;
// //         height: 18px;
// //       }

// //       .spinner {
// //         width: 18px;
// //         height: 18px;
// //         border: 2px solid rgba(255, 255, 255, 0.3);
// //         border-top-color: #ffffff;
// //         border-radius: 50%;
// //         animation: spin 0.7s linear infinite;
// //       }
// //       @keyframes spin {
// //         to {
// //           transform: rotate(360deg);
// //         }
// //       }

// //       /* Bottom Features Footer */
// //       .card-footer {
// //         display: grid;
// //         grid-template-columns: repeat(3, 1fr);
// //         background: #f9fafb;
// //         border-top: 1px solid #eef2f6;
// //       }

// //       .footer-item {
// //         display: flex;
// //         flex-direction: column;
// //         align-items: center;
// //         justify-content: center;
// //         padding: 20px 10px;
// //         gap: 8px;
// //         text-align: center;
// //       }

// //       .footer-item:not(:last-child) {
// //         border-right: 1px solid #eef2f6;
// //       }

// //       .footer-item svg {
// //         width: 20px;
// //         height: 20px;
// //         color: #6366f1;
// //       }

// //       .footer-item span {
// //         font-size: 11px;
// //         font-weight: 500;
// //         color: #6b7280;
// //       }

// //       /* ===== Responsive ===== */
// //       @media (max-width: 900px) {
// //         .login-screen {
// //           grid-template-columns: 1fr;
// //           grid-template-rows: auto 1fr;
// //         }
// //         .brand-side {
// //           padding: 40px 24px;
// //           min-height: 220px;
// //         }
// //         .brand-middle,
// //         .brand-bottom {
// //           display: none;
// //         }
// //         .form-side {
// //           padding: 24px 16px;
// //           align-items: flex-start;
// //         }
// //         .card-content {
// //           padding: 32px 24px 24px;
// //         }
// //       }

// //       @media (prefers-reduced-motion: reduce) {
// //         .features li,
// //         .form-card,
// //         .login-error {
// //           animation: none;
// //         }
// //       }
// //     `,
// //   ],
// //   template: `
// //     <div class="login-screen">
// //       <!-- LEFT: business brand panel -->
// //       <aside class="brand-side">
// //         <!-- CHANGED: real company logo + "Tanveer Industries" title -->
// //         <div class="brand-top">
// //           <img class="brand-logo" [src]="logoSrc" alt="Tanveer Industries" />
// //           <div>
// //             <h1 class="brand-name">Tanveer Industries</h1>
// //             <p class="brand-tag">Factory Billing &amp; Customer Management</p>
// //           </div>
// //         </div>

// //         <div class="brand-middle">
// //           <h2 class="headline">
// //             Every bill, payment and balance — <em>in one ledger.</em>
// //           </h2>
// //           <p class="lead">
// //             Manage customer accounts, create and track bills, record payments
// //             and keep your monthly statements accurate and up to date.
// //           </p>
// //           <ul class="features">
// //             <li>
// //               <svg
// //                 viewBox="0 0 24 24"
// //                 fill="none"
// //                 stroke="currentColor"
// //                 stroke-width="2"
// //                 stroke-linecap="round"
// //                 stroke-linejoin="round"
// //               >
// //                 <path d="M6 3h9l4 4v14H6z" />
// //                 <path d="M14 3v5h5M9 13h7M9 17h7" />
// //               </svg>
// //               Bills &amp; invoices
// //             </li>
// //             <li>
// //               <svg
// //                 viewBox="0 0 24 24"
// //                 fill="none"
// //                 stroke="currentColor"
// //                 stroke-width="2"
// //                 stroke-linecap="round"
// //                 stroke-linejoin="round"
// //               >
// //                 <circle cx="9" cy="8" r="3.5" />
// //                 <path
// //                   d="M2.5 20a6.5 6.5 0 0 1 13 0M16 5a3.5 3.5 0 0 1 0 7M18 14.5a6.5 6.5 0 0 1 3.5 5.5"
// //                 />
// //               </svg>
// //               Customer accounts &amp; ledger
// //             </li>
// //             <li>
// //               <svg
// //                 viewBox="0 0 24 24"
// //                 fill="none"
// //                 stroke="currentColor"
// //                 stroke-width="2"
// //                 stroke-linecap="round"
// //                 stroke-linejoin="round"
// //               >
// //                 <rect x="2.5" y="6" width="19" height="13" rx="2" />
// //                 <path d="M2.5 10.5h19M6.5 15h3" />
// //               </svg>
// //               Payments, arrears &amp; advances
// //             </li>
// //             <li>
// //               <svg
// //                 viewBox="0 0 24 24"
// //                 fill="none"
// //                 stroke="currentColor"
// //                 stroke-width="2"
// //                 stroke-linecap="round"
// //                 stroke-linejoin="round"
// //               >
// //                 <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
// //               </svg>
// //               Monthly statements &amp; reports
// //             </li>
// //           </ul>
// //         </div>

// //         <div class="brand-bottom">Authorised administrators only</div>
// //       </aside>

// //       <!-- RIGHT: Modern Form Side -->
// //       <main class="form-side">
// //         <div class="form-card">
// //           <!-- Top Gradient Border -->
// //           <div class="card-top-bar"></div>

// //           <div class="card-content">
// //             <!-- Secure Badge -->
// //             <div class="secure-badge">
// //               <svg
// //                 viewBox="0 0 24 24"
// //                 fill="none"
// //                 stroke="currentColor"
// //                 stroke-width="2.5"
// //                 stroke-linecap="round"
// //                 stroke-linejoin="round"
// //               >
// //                 <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
// //                 <path d="m9 12 2 2 4-4" />
// //               </svg>
// //               Secure sign-in
// //             </div>

// //             <h2>Welcome back</h2>
// //             <p class="sub">Enter your credentials to access your workspace.</p>

// //             <div class="login-error" role="alert" *ngIf="error">
// //               <span>⚠</span><span>{{ error }}</span>
// //             </div>

// //             <form (ngSubmit)="submit()">
// //               <!-- Email Field -->
// //               <div class="form-group">
// //                 <label for="login-email">Email address</label>
// //                 <div class="input-wrapper">
// //                   <div class="input-icon-box">
// //                     <svg
// //                       viewBox="0 0 24 24"
// //                       fill="none"
// //                       stroke="currentColor"
// //                       stroke-width="2"
// //                       stroke-linecap="round"
// //                       stroke-linejoin="round"
// //                     >
// //                       <rect x="3" y="5" width="18" height="14" rx="2" />
// //                       <path d="m3 7 9 6 9-6" />
// //                     </svg>
// //                   </div>
// //                   <input
// //                     id="login-email"
// //                     type="email"
// //                     [(ngModel)]="email"
// //                     name="email"
// //                     placeholder="you@company.com"
// //                     autocomplete="username"
// //                     required
// //                   />
// //                 </div>
// //               </div>

// //               <!-- Password Field -->
// //               <div class="form-group">
// //                 <div class="label-row">
// //                   <label for="login-password">Password</label>
// //                   <!-- <a class="forgot-link" (click)="forgot()">Forgot password?</a> -->
// //                 </div>
// //                 <div class="input-wrapper">
// //                   <div class="input-icon-box">
// //                     <svg
// //                       viewBox="0 0 24 24"
// //                       fill="none"
// //                       stroke="currentColor"
// //                       stroke-width="2"
// //                       stroke-linecap="round"
// //                       stroke-linejoin="round"
// //                     >
// //                       <rect x="4" y="11" width="16" height="10" rx="2" />
// //                       <path d="M8 11V7a4 4 0 0 1 8 0v4" />
// //                     </svg>
// //                   </div>
// //                   <input
// //                     id="login-password"
// //                     [type]="showPassword ? 'text' : 'password'"
// //                     [(ngModel)]="password"
// //                     name="password"
// //                     placeholder="Enter your password"
// //                     autocomplete="current-password"
// //                     (keydown)="checkCaps($event)"
// //                     (keyup)="checkCaps($event)"
// //                     (blur)="capsLock = false"
// //                     required
// //                   />
// //                   <button
// //                     type="button"
// //                     class="eye-btn"
// //                     (click)="showPassword = !showPassword"
// //                     [attr.aria-label]="
// //                       showPassword ? 'Hide password' : 'Show password'
// //                     "
// //                   >
// //                     <svg
// //                       *ngIf="!showPassword"
// //                       viewBox="0 0 24 24"
// //                       fill="none"
// //                       stroke="currentColor"
// //                       stroke-width="2"
// //                       stroke-linecap="round"
// //                       stroke-linejoin="round"
// //                     >
// //                       <path
// //                         d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"
// //                       />
// //                       <circle cx="12" cy="12" r="3" />
// //                     </svg>
// //                     <svg
// //                       *ngIf="showPassword"
// //                       viewBox="0 0 24 24"
// //                       fill="none"
// //                       stroke="currentColor"
// //                       stroke-width="2"
// //                       stroke-linecap="round"
// //                       stroke-linejoin="round"
// //                     >
// //                       <path d="M3 3l18 18" />
// //                       <path
// //                         d="M10.6 6.1A10.8 10.8 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3.2 4.1M6.5 6.9C3.7 8.7 2 12 2 12s3.6 7 10 7a10 10 0 0 0 4-.8"
// //                       />
// //                       <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" />
// //                     </svg>
// //                   </button>
// //                 </div>
// //                 <div class="caps-warning" *ngIf="capsLock">Caps Lock is on</div>
// //               </div>

// //               <!-- Submit Button -->
// //               <button type="submit" class="submit-btn" [disabled]="loading">
// //                 <span class="spinner" *ngIf="loading"></span>
// //                 <ng-container *ngIf="!loading">
// //                   Sign in
// //                   <svg
// //                     viewBox="0 0 24 24"
// //                     fill="none"
// //                     stroke="currentColor"
// //                     stroke-width="2"
// //                     stroke-linecap="round"
// //                     stroke-linejoin="round"
// //                   >
// //                     <path d="M5 12h14M12 5l7 7-7 7" />
// //                   </svg>
// //                 </ng-container>
// //                 <span *ngIf="loading">Signing in...</span>
// //               </button>
// //             </form>
// //           </div>

// //           <!-- Bottom Feature Bar -->
// //           <div class="card-footer">
// //             <div class="footer-item">
// //               <svg
// //                 viewBox="0 0 24 24"
// //                 fill="none"
// //                 stroke="currentColor"
// //                 stroke-width="2"
// //                 stroke-linecap="round"
// //                 stroke-linejoin="round"
// //               >
// //                 <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
// //                 <path d="M7 11V7a5 5 0 0 1 10 0v4" />
// //               </svg>
// //               <span>Encrypted sign-in</span>
// //             </div>
// //             <div class="footer-item">
// //               <svg
// //                 viewBox="0 0 24 24"
// //                 fill="none"
// //                 stroke="currentColor"
// //                 stroke-width="2"
// //                 stroke-linecap="round"
// //                 stroke-linejoin="round"
// //               >
// //                 <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
// //               </svg>
// //               <span>Role-based access</span>
// //             </div>
// //             <div class="footer-item">
// //               <svg
// //                 viewBox="0 0 24 24"
// //                 fill="none"
// //                 stroke="currentColor"
// //                 stroke-width="2"
// //                 stroke-linecap="round"
// //                 stroke-linejoin="round"
// //               >
// //                 <rect x="4" y="4" width="16" height="16" rx="2" ry="2" />
// //                 <path
// //                   d="M9 9h6v6H9zM4 9h2M18 9h2M4 15h2M18 15h2M9 4v2M15 4v2M9 18v2M15 18v2"
// //                 />
// //               </svg>
// //               <span>Company-level data</span>
// //             </div>
// //           </div>
// //         </div>
// //       </main>
// //     </div>
// //   `,
// // })
// // export class LoginComponent {
// //   // Logo used in the brand panel (saved locally in this file)
// //   logoSrc = LOGIN_LOGO;

// //   email = '';
// //   password = '';
// //   error = '';
// //   loading = false;
// //   showPassword = false;
// //   capsLock = false;

// //   constructor(
// //     private auth: AuthService,
// //     private router: Router,
// //     private toast: ToastService,
// //   ) {}

// //   checkCaps(event: KeyboardEvent): void {
// //     this.capsLock =
// //       !!event.getModifierState && event.getModifierState('CapsLock');
// //   }

// //   submit(): void {
// //     if (!this.email || !this.password) return;
// //     this.loading = true;
// //     this.error = '';
// //     this.auth.login(this.email, this.password).subscribe({
// //       next: () => {
// //         this.loading = false;
// //         this.router.navigate(['/dashboard']);
// //       },
// //       error: (err) => {
// //         this.loading = false;
// //         this.error =
// //           err?.error?.message || 'Invalid email or password. Please try again.';
// //       },
// //     });
// //   }

// //   forgot(): void {
// //     this.toast.error(
// //       'Password reset is not wired to email in this build. Use the demo credentials shown below.',
// //     );
// //   }
// // }

// import { Component } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { FormsModule } from '@angular/forms';
// import { Router } from '@angular/router';
// import { AuthService } from '../../services/auth.service';
// import { ToastService } from '../../services/toast.service';
// // Company logo, saved right here in this file (same method as the invoice component).
// const LOGIN_LOGO =
//   'data:image/png;base64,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';

// @Component({
//   selector: 'app-login',
//   standalone: true,
//   imports: [CommonModule, FormsModule],
//   styles: [
//     `
//       :host {
//         display: block;
//         font-family:
//           'Inter',
//           -apple-system,
//           BlinkMacSystemFont,
//           'Segoe UI',
//           Roboto,
//           Helvetica,
//           Arial,
//           sans-serif;
//       }

//       /* ===== Layout ===== */
//       .login-screen {
//         min-height: 100vh;
//         display: grid;
//         grid-template-columns: 1.1fr 1fr;
//       }

//       /* ===== LEFT: Brand Side (Kept as you liked it) ===== */
//       .brand-side {
//         position: relative;
//         display: flex;
//         flex-direction: column;
//         justify-content: space-between;
//         padding: 56px 64px;
//         color: #ffffff;
//         overflow: hidden;
//         background:
//           linear-gradient(rgba(10, 20, 35, 0.88), rgba(10, 20, 35, 0.96)),
//           url('https://cdn.salla.sa/dPpwa/301720f3-8a11-48a5-87ea-26347b1b9926-1000x1000-UGhkF1JPJPJi0T7TS6X6Y8C0rhq9LA8laF9bF9Vm.jpg')
//             center / cover no-repeat;
//       }

//       .brand-top {
//         display: flex;
//         align-items: center;
//         gap: 18px;
//         z-index: 2;
//       }

//       /* CHANGED: replaces the old circular "STS" .mark with the real company logo */
//       .brand-logo {
//         height: 64px;
//         width: auto;
//         flex-shrink: 0;
//         object-fit: contain;
//         image-rendering: auto;
//         background: transparent;
//         display: block;
//         filter: drop-shadow(0 6px 14px rgba(0, 0, 0, 0.45));
//       }

//       /* Same look as the invoice header: clean Apple-style bold title */
//       .brand-name {
//         margin: 0;
//         font-family:
//           -apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Inter',
//           'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
//         font-size: 28px;
//         font-weight: 700;
//         letter-spacing: -0.01em;
//         text-transform: uppercase;
//         line-height: 1.1;
//         color: #ffffff;
//       }

//       .brand-tag {
//         margin: 8px 0 0;
//         font-family:
//           -apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Inter', 'Segoe UI',
//           Roboto, Helvetica, Arial, sans-serif;
//         font-size: 11px;
//         font-weight: 500;
//         letter-spacing: 1px;
//         text-transform: uppercase;
//         color: #9ca3af;
//       }

//       .brand-middle {
//         margin: 48px 0;
//         z-index: 2;
//       }

//       .headline {
//         margin: 0 0 16px;
//         max-width: 480px;
//         font-family: var(--font-display, sans-serif);
//         font-size: 38px;
//         line-height: 1.2;
//         font-weight: 700;
//       }

//       .headline em {
//         font-style: normal;
//         color: #d4a84b;
//       }

//       .lead {
//         margin: 0 0 36px;
//         max-width: 460px;
//         font-size: 15px;
//         line-height: 1.6;
//         color: #d1d5db;
//       }

//       .features {
//         list-style: none;
//         margin: 0;
//         padding: 0;
//         display: grid;
//         gap: 14px;
//         max-width: 480px;
//       }

//       .features li {
//         display: flex;
//         align-items: center;
//         gap: 14px;
//         padding: 14px 18px;
//         font-size: 14px;
//         font-weight: 500;
//         background: rgba(15, 25, 40, 0.7);
//         border: 1px solid rgba(255, 255, 255, 0.08);
//         border-left: 3px solid #d4a84b;
//         border-radius: 8px;
//         backdrop-filter: blur(8px);
//         opacity: 0;
//         transform: translateX(-10px);
//         animation: slide-in 0.55s ease forwards;
//       }

//       .features li:nth-child(2) {
//         animation-delay: 0.1s;
//         border-left-color: #4ade80;
//       }
//       .features li:nth-child(3) {
//         animation-delay: 0.2s;
//       }
//       .features li:nth-child(4) {
//         animation-delay: 0.3s;
//         border-left-color: #4ade80;
//       }

//       .features svg {
//         width: 20px;
//         height: 20px;
//         flex-shrink: 0;
//         color: #d4a84b;
//       }
//       .features li:nth-child(even) svg {
//         color: #4ade80;
//       }

//       @keyframes slide-in {
//         to {
//           opacity: 1;
//           transform: none;
//         }
//       }

//       .brand-bottom {
//         display: flex;
//         align-items: center;
//         gap: 12px;
//         font-size: 12px;
//         color: #9ca3af;
//         z-index: 2;
//       }

//       .brand-bottom::before {
//         content: '';
//         width: 28px;
//         height: 4px;
//         background: repeating-linear-gradient(
//           90deg,
//           #d4a84b 0 7px,
//           transparent 7px 12px
//         );
//       }

//       /* ===== RIGHT: Modern Form Side (Based on your screenshot) ===== */
//       .form-side {
//         display: flex;
//         align-items: center;
//         justify-content: center;
//         padding: 40px 20px;
//         /* Subtle grid pattern background */
//         background-color: #f4f6fb;
//         background-image:
//           linear-gradient(rgba(255, 255, 255, 0.6) 1px, transparent 1px),
//           linear-gradient(90deg, rgba(255, 255, 255, 0.6) 1px, transparent 1px);
//         background-size: 40px 40px;
//         background-position: center;
//       }

//       .form-card {
//         width: 100%;
//         max-width: 460px;
//         background: #ffffff;
//         border-radius: 20px;
//         box-shadow:
//           0 20px 40px -10px rgba(0, 0, 0, 0.05),
//           0 0 20px rgba(0, 0, 0, 0.02);
//         overflow: hidden;
//         border: 1px solid #eef2f6;
//         animation: rise 0.5s cubic-bezier(0.2, 0.8, 0.2, 1) both;
//       }

//       /* Top gradient line */
//       .card-top-bar {
//         height: 6px;
//         background: linear-gradient(90deg, #6366f1, #3b82f6, #10b981);
//       }

//       .card-content {
//         padding: 40px 40px 32px;
//       }

//       @keyframes rise {
//         from {
//           opacity: 0;
//           transform: translateY(20px);
//         }
//         to {
//           opacity: 1;
//           transform: none;
//         }
//       }

//       /* Badge */
//       .secure-badge {
//         display: inline-flex;
//         align-items: center;
//         gap: 6px;
//         padding: 6px 12px;
//         background: #ecfdf5;
//         color: #059669;
//         font-size: 12px;
//         font-weight: 600;
//         border-radius: 20px;
//         margin-bottom: 24px;
//         border: 1px solid #d1fae5;
//       }
//       .secure-badge svg {
//         width: 14px;
//         height: 14px;
//       }

//       .card-content h2 {
//         margin: 0 0 8px;
//         font-size: 32px;
//         font-weight: 800;
//         color: #111827;
//         letter-spacing: -0.5px;
//       }

//       .card-content .sub {
//         margin: 0 0 32px;
//         font-size: 14px;
//         color: #6b7280;
//         line-height: 1.5;
//       }

//       /* Error Message */
//       .login-error {
//         display: flex;
//         gap: 10px;
//         align-items: flex-start;
//         margin-bottom: 24px;
//         padding: 14px;
//         font-size: 13px;
//         color: #b91c1c;
//         background: #fef2f2;
//         border: 1px solid #fecaca;
//         border-radius: 10px;
//         animation: shake 0.4s;
//       }
//       @keyframes shake {
//         20%,
//         60% {
//           transform: translateX(-5px);
//         }
//         40%,
//         80% {
//           transform: translateX(5px);
//         }
//       }

//       /* Form Fields */
//       .form-group {
//         margin-bottom: 24px;
//       }

//       .label-row {
//         display: flex;
//         justify-content: space-between;
//         align-items: center;
//         margin-bottom: 8px;
//       }

//       .form-group label {
//         display: block;
//         font-size: 14px;
//         font-weight: 600;
//         color: #111827;
//       }

//       .forgot-link {
//         font-size: 13px;
//         font-weight: 600;
//         color: #6366f1;
//         text-decoration: none;
//         cursor: pointer;
//         transition: color 0.2s;
//       }
//       .forgot-link:hover {
//         color: #4f46e5;
//         text-decoration: underline;
//       }

//       .input-wrapper {
//         position: relative;
//         display: flex;
//         align-items: center;
//       }

//       .input-icon-box {
//         position: absolute;
//         left: 12px;
//         width: 32px;
//         height: 32px;
//         background: #eef2ff;
//         border-radius: 8px;
//         display: flex;
//         align-items: center;
//         justify-content: center;
//         color: #6366f1;
//         pointer-events: none;
//         transition: all 0.2s;
//       }
//       .input-icon-box svg {
//         width: 18px;
//         height: 18px;
//       }

//       .input-wrapper input {
//         width: 100%;
//         padding: 14px 14px 14px 56px;
//         border: 1.5px solid #e5e7eb;
//         border-radius: 12px;
//         background: #ffffff;
//         color: #111827;
//         font-size: 14px;
//         font-weight: 500;
//         outline: none;
//         transition: all 0.2s ease;
//       }

//       .input-wrapper input::placeholder {
//         color: #9ca3af;
//         font-weight: 400;
//       }

//       /* Focus State */
//       .input-wrapper input:focus {
//         border-color: #6366f1;
//         box-shadow: 0 0 0 4px rgba(99, 102, 241, 0.1);
//       }

//       .input-wrapper input:focus + .input-icon-box {
//         background: #6366f1;
//         color: #ffffff;
//       }

//       .eye-btn {
//         position: absolute;
//         right: 12px;
//         background: transparent;
//         border: none;
//         color: #9ca3af;
//         cursor: pointer;
//         padding: 4px;
//         display: flex;
//         align-items: center;
//         justify-content: center;
//         border-radius: 6px;
//         transition: color 0.2s;
//       }
//       .eye-btn:hover {
//         color: #4b5563;
//       }
//       .eye-btn svg {
//         width: 20px;
//         height: 20px;
//       }

//       .caps-warning {
//         margin-top: 6px;
//         font-size: 12px;
//         color: #d97706;
//         font-weight: 500;
//       }

//       /* Submit Button */
//       .submit-btn {
//         width: 100%;
//         padding: 16px;
//         background: #6366f1; /* Indigo */
//         color: #ffffff;
//         border: none;
//         border-radius: 12px;
//         font-size: 15px;
//         font-weight: 600;
//         cursor: pointer;
//         display: flex;
//         align-items: center;
//         justify-content: center;
//         gap: 8px;
//         transition: all 0.2s ease;
//         box-shadow: 0 4px 12px rgba(99, 102, 241, 0.3);
//         margin-top: 8px;
//       }

//       .submit-btn:hover:not(:disabled) {
//         background: #4f46e5;
//         transform: translateY(-2px);
//         box-shadow: 0 6px 16px rgba(99, 102, 241, 0.4);
//       }

//       .submit-btn:active:not(:disabled) {
//         transform: translateY(0);
//       }

//       .submit-btn:disabled {
//         opacity: 0.7;
//         cursor: not-allowed;
//         background: #9ca3af;
//         box-shadow: none;
//       }

//       .submit-btn svg {
//         width: 18px;
//         height: 18px;
//       }

//       .spinner {
//         width: 18px;
//         height: 18px;
//         border: 2px solid rgba(255, 255, 255, 0.3);
//         border-top-color: #ffffff;
//         border-radius: 50%;
//         animation: spin 0.7s linear infinite;
//       }
//       @keyframes spin {
//         to {
//           transform: rotate(360deg);
//         }
//       }

//       /* Bottom Features Footer */
//       .card-footer {
//         display: grid;
//         grid-template-columns: repeat(3, 1fr);
//         background: #f9fafb;
//         border-top: 1px solid #eef2f6;
//       }

//       .footer-item {
//         display: flex;
//         flex-direction: column;
//         align-items: center;
//         justify-content: center;
//         padding: 20px 10px;
//         gap: 8px;
//         text-align: center;
//       }

//       .footer-item:not(:last-child) {
//         border-right: 1px solid #eef2f6;
//       }

//       .footer-item svg {
//         width: 20px;
//         height: 20px;
//         color: #6366f1;
//       }

//       .footer-item span {
//         font-size: 11px;
//         font-weight: 500;
//         color: #6b7280;
//       }

//       /* ===== Responsive ===== */
//       @media (max-width: 900px) {
//         .login-screen {
//           grid-template-columns: 1fr;
//           grid-template-rows: auto 1fr;
//         }
//         .brand-side {
//           padding: 40px 24px;
//           min-height: 220px;
//         }
//         .brand-middle,
//         .brand-bottom {
//           display: none;
//         }
//         .form-side {
//           padding: 24px 16px;
//           align-items: flex-start;
//         }
//         .card-content {
//           padding: 32px 24px 24px;
//         }
//       }

//       @media (prefers-reduced-motion: reduce) {
//         .features li,
//         .form-card,
//         .login-error {
//           animation: none;
//         }
//       }
//     `,
//   ],
//   template: `
//     <div class="login-screen">
//       <!-- LEFT: business brand panel -->
//       <aside class="brand-side">
//         <!-- CHANGED: real company logo + "Tanveer Industries" title -->
//         <div class="brand-top">
//           <img class="brand-logo" [src]="logoSrc" alt="Tanveer Industries" />
//           <div>
//             <h1 class="brand-name">Tanveer Industries</h1>
//             <p class="brand-tag">Factory Billing &amp; Customer Management</p>
//           </div>
//         </div>

//         <div class="brand-middle">
//           <h2 class="headline">
//             Every bill, payment and balance — <em>in one ledger.</em>
//           </h2>
//           <p class="lead">
//             Manage customer accounts, create and track bills, record payments
//             and keep your monthly statements accurate and up to date.
//           </p>
//           <ul class="features">
//             <li>
//               <svg
//                 viewBox="0 0 24 24"
//                 fill="none"
//                 stroke="currentColor"
//                 stroke-width="2"
//                 stroke-linecap="round"
//                 stroke-linejoin="round"
//               >
//                 <path d="M6 3h9l4 4v14H6z" />
//                 <path d="M14 3v5h5M9 13h7M9 17h7" />
//               </svg>
//               Bills &amp; invoices
//             </li>
//             <li>
//               <svg
//                 viewBox="0 0 24 24"
//                 fill="none"
//                 stroke="currentColor"
//                 stroke-width="2"
//                 stroke-linecap="round"
//                 stroke-linejoin="round"
//               >
//                 <circle cx="9" cy="8" r="3.5" />
//                 <path
//                   d="M2.5 20a6.5 6.5 0 0 1 13 0M16 5a3.5 3.5 0 0 1 0 7M18 14.5a6.5 6.5 0 0 1 3.5 5.5"
//                 />
//               </svg>
//               Customer accounts &amp; ledger
//             </li>
//             <li>
//               <svg
//                 viewBox="0 0 24 24"
//                 fill="none"
//                 stroke="currentColor"
//                 stroke-width="2"
//                 stroke-linecap="round"
//                 stroke-linejoin="round"
//               >
//                 <rect x="2.5" y="6" width="19" height="13" rx="2" />
//                 <path d="M2.5 10.5h19M6.5 15h3" />
//               </svg>
//               Payments, arrears &amp; advances
//             </li>
//             <li>
//               <svg
//                 viewBox="0 0 24 24"
//                 fill="none"
//                 stroke="currentColor"
//                 stroke-width="2"
//                 stroke-linecap="round"
//                 stroke-linejoin="round"
//               >
//                 <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
//               </svg>
//               Monthly statements &amp; reports
//             </li>
//           </ul>
//         </div>

//         <div class="brand-bottom">Authorised administrators only</div>
//       </aside>

//       <!-- RIGHT: Modern Form Side -->
//       <main class="form-side">
//         <div class="form-card">
//           <!-- Top Gradient Border -->
//           <div class="card-top-bar"></div>

//           <div class="card-content">
//             <!-- Secure Badge -->
//             <div class="secure-badge">
//               <svg
//                 viewBox="0 0 24 24"
//                 fill="none"
//                 stroke="currentColor"
//                 stroke-width="2.5"
//                 stroke-linecap="round"
//                 stroke-linejoin="round"
//               >
//                 <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
//                 <path d="m9 12 2 2 4-4" />
//               </svg>
//               Secure sign-in
//             </div>

//             <h2>Welcome back</h2>
//             <p class="sub">Enter your credentials to access your workspace.</p>

//             <div class="login-error" role="alert" *ngIf="error">
//               <span>⚠</span><span>{{ error }}</span>
//             </div>

//             <form (ngSubmit)="submit()">
//               <!-- Email Field -->
//               <div class="form-group">
//                 <label for="login-email">Email address</label>
//                 <div class="input-wrapper">
//                   <div class="input-icon-box">
//                     <svg
//                       viewBox="0 0 24 24"
//                       fill="none"
//                       stroke="currentColor"
//                       stroke-width="2"
//                       stroke-linecap="round"
//                       stroke-linejoin="round"
//                     >
//                       <rect x="3" y="5" width="18" height="14" rx="2" />
//                       <path d="m3 7 9 6 9-6" />
//                     </svg>
//                   </div>
//                   <input
//                     id="login-email"
//                     type="email"
//                     [(ngModel)]="email"
//                     name="email"
//                     placeholder="you@company.com"
//                     autocomplete="username"
//                     required
//                   />
//                 </div>
//               </div>

//               <!-- Password Field -->
//               <div class="form-group">
//                 <div class="label-row">
//                   <label for="login-password">Password</label>
//                   <!-- <a class="forgot-link" (click)="forgot()">Forgot password?</a> -->
//                 </div>
//                 <div class="input-wrapper">
//                   <div class="input-icon-box">
//                     <svg
//                       viewBox="0 0 24 24"
//                       fill="none"
//                       stroke="currentColor"
//                       stroke-width="2"
//                       stroke-linecap="round"
//                       stroke-linejoin="round"
//                     >
//                       <rect x="4" y="11" width="16" height="10" rx="2" />
//                       <path d="M8 11V7a4 4 0 0 1 8 0v4" />
//                     </svg>
//                   </div>
//                   <input
//                     id="login-password"
//                     [type]="showPassword ? 'text' : 'password'"
//                     [(ngModel)]="password"
//                     name="password"
//                     placeholder="Enter your password"
//                     autocomplete="current-password"
//                     (keydown)="checkCaps($event)"
//                     (keyup)="checkCaps($event)"
//                     (blur)="capsLock = false"
//                     required
//                   />
//                   <button
//                     type="button"
//                     class="eye-btn"
//                     (click)="showPassword = !showPassword"
//                     [attr.aria-label]="
//                       showPassword ? 'Hide password' : 'Show password'
//                     "
//                   >
//                     <svg
//                       *ngIf="!showPassword"
//                       viewBox="0 0 24 24"
//                       fill="none"
//                       stroke="currentColor"
//                       stroke-width="2"
//                       stroke-linecap="round"
//                       stroke-linejoin="round"
//                     >
//                       <path
//                         d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"
//                       />
//                       <circle cx="12" cy="12" r="3" />
//                     </svg>
//                     <svg
//                       *ngIf="showPassword"
//                       viewBox="0 0 24 24"
//                       fill="none"
//                       stroke="currentColor"
//                       stroke-width="2"
//                       stroke-linecap="round"
//                       stroke-linejoin="round"
//                     >
//                       <path d="M3 3l18 18" />
//                       <path
//                         d="M10.6 6.1A10.8 10.8 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3.2 4.1M6.5 6.9C3.7 8.7 2 12 2 12s3.6 7 10 7a10 10 0 0 0 4-.8"
//                       />
//                       <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" />
//                     </svg>
//                   </button>
//                 </div>
//                 <div class="caps-warning" *ngIf="capsLock">Caps Lock is on</div>
//               </div>

//               <!-- Submit Button -->
//               <button type="submit" class="submit-btn" [disabled]="loading">
//                 <span class="spinner" *ngIf="loading"></span>
//                 <ng-container *ngIf="!loading">
//                   Sign in
//                   <svg
//                     viewBox="0 0 24 24"
//                     fill="none"
//                     stroke="currentColor"
//                     stroke-width="2"
//                     stroke-linecap="round"
//                     stroke-linejoin="round"
//                   >
//                     <path d="M5 12h14M12 5l7 7-7 7" />
//                   </svg>
//                 </ng-container>
//                 <span *ngIf="loading">Signing in...</span>
//               </button>
//             </form>
//           </div>

//           <!-- Bottom Feature Bar -->
//           <div class="card-footer">
//             <div class="footer-item">
//               <svg
//                 viewBox="0 0 24 24"
//                 fill="none"
//                 stroke="currentColor"
//                 stroke-width="2"
//                 stroke-linecap="round"
//                 stroke-linejoin="round"
//               >
//                 <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
//                 <path d="M7 11V7a5 5 0 0 1 10 0v4" />
//               </svg>
//               <span>Encrypted sign-in</span>
//             </div>
//             <div class="footer-item">
//               <svg
//                 viewBox="0 0 24 24"
//                 fill="none"
//                 stroke="currentColor"
//                 stroke-width="2"
//                 stroke-linecap="round"
//                 stroke-linejoin="round"
//               >
//                 <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
//               </svg>
//               <span>Role-based access</span>
//             </div>
//             <div class="footer-item">
//               <svg
//                 viewBox="0 0 24 24"
//                 fill="none"
//                 stroke="currentColor"
//                 stroke-width="2"
//                 stroke-linecap="round"
//                 stroke-linejoin="round"
//               >
//                 <rect x="4" y="4" width="16" height="16" rx="2" ry="2" />
//                 <path
//                   d="M9 9h6v6H9zM4 9h2M18 9h2M4 15h2M18 15h2M9 4v2M15 4v2M9 18v2M15 18v2"
//                 />
//               </svg>
//               <span>Company-level data</span>
//             </div>
//           </div>
//         </div>
//       </main>
//     </div>
//   `,
// })
// export class LoginComponent {
//   // Logo used in the brand panel (saved locally in this file)
//   logoSrc = LOGIN_LOGO;

//   email = '';
//   password = '';
//   error = '';
//   loading = false;
//   showPassword = false;
//   capsLock = false;

//   constructor(
//     private auth: AuthService,
//     private router: Router,
//     private toast: ToastService,
//   ) {}

//   checkCaps(event: KeyboardEvent): void {
//     this.capsLock =
//       !!event.getModifierState && event.getModifierState('CapsLock');
//   }

//   submit(): void {
//     if (!this.email || !this.password) return;
//     this.loading = true;
//     this.error = '';
//     this.auth.login(this.email, this.password).subscribe({
//       next: () => {
//         this.loading = false;
//         this.router.navigate(['/dashboard']);
//       },
//       error: (err) => {
//         this.loading = false;
//         this.error =
//           err?.error?.message || 'Invalid email or password. Please try again.';
//       },
//     });
//   }

//   forgot(): void {
//     this.toast.error(
//       'Password reset is not wired to email in this build. Use the demo credentials shown below.',
//     );
//   }
// }

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { ToastService } from '../../services/toast.service';
// Company logo, saved right here in this file (same method as the invoice component).
const LOGIN_LOGO =
  'data:image/png;base64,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';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  styles: [
    `
      :host {
        display: block;
        font-family:
          'Inter',
          -apple-system,
          BlinkMacSystemFont,
          'Segoe UI',
          Roboto,
          Helvetica,
          Arial,
          sans-serif;
      }

      /* ===== Layout ===== */
      .login-screen {
        min-height: 100vh;
        display: grid;
        grid-template-columns: 1.1fr 1fr;
      }

      /* ===== LEFT: Brand Side (Kept as you liked it) ===== */
      .brand-side {
        position: relative;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        padding: 56px 64px;
        color: #ffffff;
        overflow: hidden;
        background:
          linear-gradient(rgba(10, 20, 35, 0.88), rgba(10, 20, 35, 0.96)),
          url('https://cdn.salla.sa/dPpwa/301720f3-8a11-48a5-87ea-26347b1b9926-1000x1000-UGhkF1JPJPJi0T7TS6X6Y8C0rhq9LA8laF9bF9Vm.jpg')
            center / cover no-repeat;
      }

      .brand-top {
        display: flex;
        align-items: center;
        gap: 18px;
        z-index: 2;
      }

      /* CHANGED: replaces the old circular "STS" .mark with the real company logo */
      .brand-logo {
        height: 64px;
        width: auto;
        flex-shrink: 0;
        object-fit: contain;
        image-rendering: auto;
        background: transparent;
        display: block;
        filter: drop-shadow(0 6px 14px rgba(0, 0, 0, 0.45));
      }

      /* Same look as the invoice header: clean Apple-style bold title */
      .brand-name {
        margin: 0;
        font-family:
          -apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Inter',
          'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
        font-size: 28px;
        font-weight: 700;
        letter-spacing: -0.01em;
        text-transform: uppercase;
        line-height: 1.1;
        color: #ffffff;
      }

      .brand-tag {
        margin: 8px 0 0;
        font-family:
          -apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Inter', 'Segoe UI',
          Roboto, Helvetica, Arial, sans-serif;
        font-size: 11px;
        font-weight: 500;
        letter-spacing: 1px;
        text-transform: uppercase;
        color: #9ca3af;
      }

      .brand-middle {
        margin: 48px 0;
        z-index: 2;
      }

      .headline {
        margin: 0 0 16px;
        max-width: 480px;
        font-family: var(--font-display, sans-serif);
        font-size: 38px;
        line-height: 1.2;
        font-weight: 700;
      }

      .headline em {
        font-style: normal;
        color: #d4a84b;
      }

      .lead {
        margin: 0 0 36px;
        max-width: 460px;
        font-size: 15px;
        line-height: 1.6;
        color: #d1d5db;
      }

      .features {
        list-style: none;
        margin: 0;
        padding: 0;
        display: grid;
        gap: 14px;
        max-width: 480px;
      }

      .features li {
        display: flex;
        align-items: center;
        gap: 14px;
        padding: 14px 18px;
        font-size: 14px;
        font-weight: 500;
        background: rgba(15, 25, 40, 0.7);
        border: 1px solid rgba(255, 255, 255, 0.08);
        border-left: 3px solid #d4a84b;
        border-radius: 8px;
        backdrop-filter: blur(8px);
        opacity: 0;
        transform: translateX(-10px);
        animation: slide-in 0.55s ease forwards;
      }

      .features li:nth-child(2) {
        animation-delay: 0.1s;
        border-left-color: #4ade80;
      }
      .features li:nth-child(3) {
        animation-delay: 0.2s;
      }
      .features li:nth-child(4) {
        animation-delay: 0.3s;
        border-left-color: #4ade80;
      }

      .features svg {
        width: 20px;
        height: 20px;
        flex-shrink: 0;
        color: #d4a84b;
      }
      .features li:nth-child(even) svg {
        color: #4ade80;
      }

      @keyframes slide-in {
        to {
          opacity: 1;
          transform: none;
        }
      }

      .brand-bottom {
        display: flex;
        align-items: center;
        gap: 12px;
        font-size: 12px;
        color: #9ca3af;
        z-index: 2;
      }

      .brand-bottom::before {
        content: '';
        width: 28px;
        height: 4px;
        background: repeating-linear-gradient(
          90deg,
          #d4a84b 0 7px,
          transparent 7px 12px
        );
      }

      /* ===== RIGHT: Modern Form Side (Based on your screenshot) ===== */
      .form-side {
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 40px 20px;
        /* Subtle grid pattern background */
        background-color: #f4f6fb;
        background-image:
          linear-gradient(rgba(255, 255, 255, 0.6) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255, 255, 255, 0.6) 1px, transparent 1px);
        background-size: 40px 40px;
        background-position: center;
      }

      .form-card {
        width: 100%;
        max-width: 460px;
        background: #ffffff;
        border-radius: 20px;
        box-shadow:
          0 20px 40px -10px rgba(0, 0, 0, 0.05),
          0 0 20px rgba(0, 0, 0, 0.02);
        overflow: hidden;
        border: 1px solid #eef2f6;
        animation: rise 0.5s cubic-bezier(0.2, 0.8, 0.2, 1) both;
      }

      /* Top gradient line */
      .card-top-bar {
        height: 6px;
        background: linear-gradient(90deg, #6366f1, #3b82f6, #10b981);
      }

      .card-content {
        padding: 40px 40px 32px;
      }

      @keyframes rise {
        from {
          opacity: 0;
          transform: translateY(20px);
        }
        to {
          opacity: 1;
          transform: none;
        }
      }

      /* Badge */
      .secure-badge {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 6px 12px;
        background: #ecfdf5;
        color: #059669;
        font-size: 12px;
        font-weight: 600;
        border-radius: 20px;
        margin-bottom: 24px;
        border: 1px solid #d1fae5;
      }
      .secure-badge svg {
        width: 14px;
        height: 14px;
      }

      .card-content h2 {
        margin: 0 0 8px;
        font-size: 32px;
        font-weight: 800;
        color: #111827;
        letter-spacing: -0.5px;
      }

      .card-content .sub {
        margin: 0 0 32px;
        font-size: 14px;
        color: #6b7280;
        line-height: 1.5;
      }

      /* Error Message */
      .login-error {
        display: flex;
        gap: 10px;
        align-items: flex-start;
        margin-bottom: 24px;
        padding: 14px;
        font-size: 13px;
        color: #b91c1c;
        background: #fef2f2;
        border: 1px solid #fecaca;
        border-radius: 10px;
        animation: shake 0.4s;
      }
      @keyframes shake {
        20%,
        60% {
          transform: translateX(-5px);
        }
        40%,
        80% {
          transform: translateX(5px);
        }
      }

      /* Form Fields */
      .form-group {
        margin-bottom: 24px;
      }

      .label-row {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 8px;
      }

      .form-group label {
        display: block;
        font-size: 14px;
        font-weight: 600;
        color: #111827;
      }

      .forgot-link {
        font-size: 13px;
        font-weight: 600;
        color: #6366f1;
        text-decoration: none;
        cursor: pointer;
        transition: color 0.2s;
      }
      .forgot-link:hover {
        color: #4f46e5;
        text-decoration: underline;
      }

      .input-wrapper {
        position: relative;
        display: flex;
        align-items: center;
      }

      .input-icon-box {
        position: absolute;
        left: 12px;
        width: 32px;
        height: 32px;
        background: #eef2ff;
        border-radius: 8px;
        display: flex;
        align-items: center;
        justify-content: center;
        color: #6366f1;
        pointer-events: none;
        transition: all 0.2s;
      }
      .input-icon-box svg {
        width: 18px;
        height: 18px;
      }

      .input-wrapper input {
        width: 100%;
        padding: 14px 14px 14px 56px;
        border: 1.5px solid #e5e7eb;
        border-radius: 12px;
        background: #ffffff;
        color: #111827;
        font-size: 14px;
        font-weight: 500;
        outline: none;
        transition: all 0.2s ease;
      }

      .input-wrapper input::placeholder {
        color: #9ca3af;
        font-weight: 400;
      }

      /* Focus State */
      .input-wrapper input:focus {
        border-color: #6366f1;
        box-shadow: 0 0 0 4px rgba(99, 102, 241, 0.1);
      }

      .input-wrapper input:focus + .input-icon-box {
        background: #6366f1;
        color: #ffffff;
      }

      .eye-btn {
        position: absolute;
        right: 12px;
        background: transparent;
        border: none;
        color: #9ca3af;
        cursor: pointer;
        padding: 4px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 6px;
        transition: color 0.2s;
      }
      .eye-btn:hover {
        color: #4b5563;
      }
      .eye-btn svg {
        width: 20px;
        height: 20px;
      }

      .caps-warning {
        margin-top: 6px;
        font-size: 12px;
        color: #d97706;
        font-weight: 500;
      }

      /* Submit Button */
      .submit-btn {
        width: 100%;
        padding: 16px;
        background: #6366f1; /* Indigo */
        color: #ffffff;
        border: none;
        border-radius: 12px;
        font-size: 15px;
        font-weight: 600;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        transition: all 0.2s ease;
        box-shadow: 0 4px 12px rgba(99, 102, 241, 0.3);
        margin-top: 8px;
      }

      .submit-btn:hover:not(:disabled) {
        background: #4f46e5;
        transform: translateY(-2px);
        box-shadow: 0 6px 16px rgba(99, 102, 241, 0.4);
      }

      .submit-btn:active:not(:disabled) {
        transform: translateY(0);
      }

      .submit-btn:disabled {
        opacity: 0.7;
        cursor: not-allowed;
        background: #9ca3af;
        box-shadow: none;
      }

      .submit-btn svg {
        width: 18px;
        height: 18px;
      }

      .spinner {
        width: 18px;
        height: 18px;
        border: 2px solid rgba(255, 255, 255, 0.3);
        border-top-color: #ffffff;
        border-radius: 50%;
        animation: spin 0.7s linear infinite;
      }
      @keyframes spin {
        to {
          transform: rotate(360deg);
        }
      }

      /* Bottom Features Footer */
      .card-footer {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        background: #f9fafb;
        border-top: 1px solid #eef2f6;
      }

      .footer-item {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        padding: 20px 10px;
        gap: 8px;
        text-align: center;
      }

      .footer-item:not(:last-child) {
        border-right: 1px solid #eef2f6;
      }

      .footer-item svg {
        width: 20px;
        height: 20px;
        color: #6366f1;
      }

      .footer-item span {
        font-size: 11px;
        font-weight: 500;
        color: #6b7280;
      }

      /* ===== Responsive ===== */
      @media (max-width: 900px) {
        .login-screen {
          grid-template-columns: 1fr;
          grid-template-rows: auto 1fr;
        }
        .brand-side {
          padding: 40px 24px;
          min-height: 220px;
        }
        .brand-middle,
        .brand-bottom {
          display: none;
        }
        .form-side {
          padding: 24px 16px;
          align-items: flex-start;
        }
        .card-content {
          padding: 32px 24px 24px;
        }
      }

      @media (prefers-reduced-motion: reduce) {
        .features li,
        .form-card,
        .login-error {
          animation: none;
        }
      }
    `,
  ],
  template: `
    <div class="login-screen">
      <!-- LEFT: business brand panel -->
      <aside class="brand-side">
        <!-- CHANGED: real company logo + "Tanveer Industries" title -->
        <div class="brand-top">
          <img class="brand-logo" [src]="logoSrc" alt="Tanveer Industries" />
          <div>
            <h1 class="brand-name">Tanveer Industries</h1>
            <p class="brand-tag">Factory Billing &amp; Customer Management</p>
          </div>
        </div>

        <div class="brand-middle">
          <h2 class="headline">
            Every bill, payment and balance — <em>in one ledger.</em>
          </h2>
          <p class="lead">
            Manage customer accounts, create and track bills, record payments
            and keep your monthly statements accurate and up to date.
          </p>
          <ul class="features">
            <li>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M6 3h9l4 4v14H6z" />
                <path d="M14 3v5h5M9 13h7M9 17h7" />
              </svg>
              Bills &amp; invoices
            </li>
            <li>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <circle cx="9" cy="8" r="3.5" />
                <path
                  d="M2.5 20a6.5 6.5 0 0 1 13 0M16 5a3.5 3.5 0 0 1 0 7M18 14.5a6.5 6.5 0 0 1 3.5 5.5"
                />
              </svg>
              Customer accounts &amp; ledger
            </li>
            <li>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <rect x="2.5" y="6" width="19" height="13" rx="2" />
                <path d="M2.5 10.5h19M6.5 15h3" />
              </svg>
              Payments, arrears &amp; advances
            </li>
            <li>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
              </svg>
              Monthly statements &amp; reports
            </li>
          </ul>
        </div>

        <div class="brand-bottom">Authorised administrators only</div>
      </aside>

      <!-- RIGHT: Modern Form Side -->
      <main class="form-side">
        <div class="form-card">
          <!-- Top Gradient Border -->
          <div class="card-top-bar"></div>

          <div class="card-content">
            <!-- Secure Badge -->
            <div class="secure-badge">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                <path d="m9 12 2 2 4-4" />
              </svg>
              Secure sign-in
            </div>

            <h2>Welcome back</h2>
            <p class="sub">Enter your credentials to access your workspace.</p>

            <div class="login-error" role="alert" *ngIf="error">
              <span>⚠</span><span>{{ error }}</span>
            </div>

            <form (ngSubmit)="submit()">
              <!-- Email Field -->
              <div class="form-group">
                <label for="login-email">Email address</label>
                <div class="input-wrapper">
                  <div class="input-icon-box">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <rect x="3" y="5" width="18" height="14" rx="2" />
                      <path d="m3 7 9 6 9-6" />
                    </svg>
                  </div>
                  <input
                    id="login-email"
                    type="email"
                    [(ngModel)]="email"
                    name="email"
                    placeholder="you@company.com"
                    autocomplete="username"
                    required
                  />
                </div>
              </div>

              <!-- Password Field -->
              <div class="form-group">
                <div class="label-row">
                  <label for="login-password">Password</label>
                  <!-- <a class="forgot-link" (click)="forgot()">Forgot password?</a> -->
                </div>
                <div class="input-wrapper">
                  <div class="input-icon-box">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <rect x="4" y="11" width="16" height="10" rx="2" />
                      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
                    </svg>
                  </div>
                  <input
                    id="login-password"
                    [type]="showPassword ? 'text' : 'password'"
                    [(ngModel)]="password"
                    name="password"
                    placeholder="Enter your password"
                    autocomplete="current-password"
                    (keydown)="checkCaps($event)"
                    (keyup)="checkCaps($event)"
                    (blur)="capsLock = false"
                    required
                  />
                  <button
                    type="button"
                    class="eye-btn"
                    (click)="showPassword = !showPassword"
                    [attr.aria-label]="
                      showPassword ? 'Hide password' : 'Show password'
                    "
                  >
                    <svg
                      *ngIf="!showPassword"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path
                        d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"
                      />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                    <svg
                      *ngIf="showPassword"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M3 3l18 18" />
                      <path
                        d="M10.6 6.1A10.8 10.8 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3.2 4.1M6.5 6.9C3.7 8.7 2 12 2 12s3.6 7 10 7a10 10 0 0 0 4-.8"
                      />
                      <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" />
                    </svg>
                  </button>
                </div>
                <div class="caps-warning" *ngIf="capsLock">Caps Lock is on</div>
              </div>

              <!-- Submit Button -->
              <button type="submit" class="submit-btn" [disabled]="loading">
                <span class="spinner" *ngIf="loading"></span>
                <ng-container *ngIf="!loading">
                  Sign in
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </ng-container>
                <span *ngIf="loading">Signing in...</span>
              </button>
            </form>
          </div>

          <!-- Bottom Feature Bar -->
          <div class="card-footer">
            <div class="footer-item">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
              <span>Encrypted sign-in</span>
            </div>
            <div class="footer-item">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
              <span>Role-based access</span>
            </div>
            <div class="footer-item">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <rect x="4" y="4" width="16" height="16" rx="2" ry="2" />
                <path
                  d="M9 9h6v6H9zM4 9h2M18 9h2M4 15h2M18 15h2M9 4v2M15 4v2M9 18v2M15 18v2"
                />
              </svg>
              <span>Company-level data</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  `,
})
export class LoginComponent {
  // Logo used in the brand panel (saved locally in this file)
  logoSrc = LOGIN_LOGO;

  email = '';
  password = '';
  error = '';
  loading = false;
  showPassword = false;
  capsLock = false;

  constructor(
    private auth: AuthService,
    private router: Router,
    private toast: ToastService,
  ) {}

  checkCaps(event: KeyboardEvent): void {
    this.capsLock =
      !!event.getModifierState && event.getModifierState('CapsLock');
  }

  submit(): void {
    if (!this.email || !this.password) return;
    this.loading = true;
    this.error = '';
    this.auth.login(this.email, this.password).subscribe({
      next: () => {
        this.loading = false;
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        this.loading = false;
        this.error =
          err?.error?.message || 'Invalid email or password. Please try again.';
      },
    });
  }

  forgot(): void {
    this.toast.error(
      'Password reset is not wired to email in this build. Use the demo credentials shown below.',
    );
  }
}
