import React from "react";
import { Link } from "react-router-dom";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

export default function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="w-full"
      style={{
        background: "linear-gradient(to right, #f0f4ff 0%, #e8f0fe 50%, #f0f4ff 100%)",
        borderBottom: "1px solid rgba(59,130,246,0.15)",
      }}
    >
      <style>{`
        .breadcrumb-link {
          color: #3b82f6;
          transition: color 0.2s ease;
          font-weight: 500;
          font-size: 13px;
        }
        .breadcrumb-link:hover {
          color: #1d4ed8;
          text-decoration: underline;
        }
        .breadcrumb-current {
          color: #1e293b;
          font-weight: 600;
          font-size: 13px;
          max-width: 260px;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .breadcrumb-separator {
          color: #94a3b8;
          display: flex;
          align-items: center;
        }
      `}</style>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8 lg:px-12 xl:px-0">
        <ol
          className="flex items-center gap-1.5 py-2.5"
          itemScope
          itemType="https://schema.org/BreadcrumbList"
        >
          {/* Home icon item */}
          <li
            className="flex items-center"
            itemProp="itemListElement"
            itemScope
            itemType="https://schema.org/ListItem"
          >
            <Link
              to="/"
              className="breadcrumb-link flex items-center gap-1"
              itemProp="item"
              aria-label="Home"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
                className="h-3.5 w-3.5"
              >
                <path
                  fillRule="evenodd"
                  d="M9.293 2.293a1 1 0 0 1 1.414 0l7 7A1 1 0 0 1 17 11h-1v6a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1v-3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-6H3a1 1 0 0 1-.707-1.707l7-7Z"
                  clipRule="evenodd"
                />
              </svg>
              <span itemProp="name" className="hidden sm:inline">Home</span>
            </Link>
            <meta itemProp="position" content="1" />
          </li>

          {items.map((item, index) => (
            <React.Fragment key={index}>
              {/* Chevron separator */}
              <li className="breadcrumb-separator" aria-hidden="true">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  className="h-3.5 w-3.5"
                >
                  <path
                    fillRule="evenodd"
                    d="M8.22 5.22a.75.75 0 0 1 1.06 0l4.25 4.25a.75.75 0 0 1 0 1.06l-4.25 4.25a.75.75 0 0 1-1.06-1.06L11.94 10 8.22 6.28a.75.75 0 0 1 0-1.06Z"
                    clipRule="evenodd"
                  />
                </svg>
              </li>

              {/* Breadcrumb item */}
              <li
                className="flex items-center"
                itemProp="itemListElement"
                itemScope
                itemType="https://schema.org/ListItem"
              >
                {item.href && index < items.length - 1 ? (
                  <Link
                    to={item.href}
                    className="breadcrumb-link"
                    itemProp="item"
                  >
                    <span itemProp="name">{item.label}</span>
                  </Link>
                ) : (
                  <span
                    className="breadcrumb-current"
                    itemProp="name"
                    aria-current="page"
                    title={item.label}
                  >
                    {item.label}
                  </span>
                )}
                <meta itemProp="position" content={String(index + 2)} />
              </li>
            </React.Fragment>
          ))}
        </ol>
      </div>
    </nav>
  );
}
