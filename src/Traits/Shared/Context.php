<?php
/**
 * Context Trait
 *
 * @package     SugarCommerce\StorageBrowser
 * @copyright   Copyright (c) 2026, ArrayPress Limited
 * @license     GPL-2.0-or-later
 * @since       1.0.0
 */

declare( strict_types=1 );

namespace SugarCommerce\StorageBrowser\Traits\Shared;

/**
 * Which integration an instance serves -- 'edd', 'woocommerce' -- so two on
 * one site keep their own caches and upload rules.
 *
 * @since 1.0.0
 */
trait Context {

	/**
	 * The context, or null.
	 *
	 * @var string|null
	 */
	private ?string $context = null;

	/**
	 * Set the context.
	 *
	 * @param string|null $context Context identifier.
	 *
	 * @return self
	 * @since 1.0.0
	 */
	public function set_context( ?string $context ): self {
		$this->context = $context;

		return $this;
	}

	/**
	 * The context, or null.
	 *
	 * @return string|null
	 * @since 1.0.0
	 */
	public function get_context(): ?string {
		return $this->context;
	}

	/**
	 * Whether there is one.
	 *
	 * @return bool
	 * @since 1.0.0
	 */
	public function has_context(): bool {
		return null !== $this->context;
	}
}
