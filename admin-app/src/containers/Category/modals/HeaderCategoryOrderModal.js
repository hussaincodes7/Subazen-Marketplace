import React from "react";
import { Button } from "react-bootstrap";
import { FaArrowDown, FaArrowUp } from "react-icons/fa";
import NewModal from "../../../components/UI/Modal";

export default function HeaderCategoryOrderModal({ show, handleClose, onSubmit, loading, error, rows, onMove }) {
  return (
    <NewModal
      show={show}
      handleClose={handleClose}
      modalTitle="Order header categories"
      footerButtonText="Save header order"
      loadingButtonText="Saving order..."
      onSubmit={onSubmit}
      loading={loading}
      submitDisabled={!rows.length}
      dialogClassName="category-modal"
    >
      <p className="text-muted">Choose the order of main product categories in the storefront header. Subcategories and homepage category sections are not affected.</p>
      <ol className="list-group list-group-numbered">
        {rows.map((row, index) => (
          <li className="list-group-item d-flex align-items-center justify-content-between gap-3" key={row._id}>
            <span className="fw-semibold">{row.name}</span>
            <span className="d-flex gap-2">
              <Button type="button" size="sm" variant="outline-secondary" aria-label={`Move ${row.name} up`} disabled={index === 0 || loading} onClick={() => onMove(index, -1)}><FaArrowUp aria-hidden="true" /></Button>
              <Button type="button" size="sm" variant="outline-secondary" aria-label={`Move ${row.name} down`} disabled={index === rows.length - 1 || loading} onClick={() => onMove(index, 1)}><FaArrowDown aria-hidden="true" /></Button>
            </span>
          </li>
        ))}
      </ol>
      {error && <div className="category-modal-error mt-3" role="alert">{error}</div>}
    </NewModal>
  );
}
