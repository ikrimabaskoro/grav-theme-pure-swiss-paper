<?php
namespace Grav\Theme;

use Grav\Common\Grav;
use Grav\Common\Theme;

class PureSwissPaper extends Theme
{
    public static function getSubscribedEvents()
    {
        return [
            'onGetPageBlueprints' => ['onGetPageBlueprints', 0],
            'onGetPageTemplates'  => ['onGetPageTemplates', 0],
            'onTwigSiteVariables' => ['onTwigSiteVariables', 0],
        ];
    }

    public function onGetPageBlueprints($event)
    {
        $types = $event->types;
        $locator = Grav::instance()['locator'];
        $types->scanBlueprints($locator->findResource('theme://blueprints', true));
    }

    public function onGetPageTemplates($event)
    {
        $types = $event->types;
        $locator = Grav::instance()['locator'];
        $types->scanTemplates($locator->findResource('theme://templates', true));
    }

    public function onTwigSiteVariables()
    {
        $grav = Grav::instance();
        $locator = $grav['locator'];
        $twig = $grav['twig'];
        $baseUrl = rtrim($grav['base_url_relative'] ?? '', '/');

        // Ensure theme_config always reflects live merged theme configuration
        $twig->twig_vars['theme_config'] = $grav['config']->get('themes.pure-swiss-paper', []);

        // Check standard Grav user://images/ stream for global favicon file
        $userFaviconUrl = '';
        foreach (['user://images/favicon.png', 'user://images/favicon.ico', 'user://images/favicon.svg'] as $stream) {
            $abs = $locator->findResource($stream, true);
            if ($abs && is_file($abs)) {
                $rel = ltrim(str_replace(ROOT_DIR, '', $abs), '/');
                $userFaviconUrl = $baseUrl . '/' . $rel;
                break;
            }
        }
        $twig->twig_vars['swiss_user_favicon'] = $userFaviconUrl;
    }
}
